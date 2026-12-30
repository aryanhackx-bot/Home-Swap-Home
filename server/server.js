// Must stay the first import: loads .env before any module reads secrets
import './env.js';
// Express Backend REST API Server for Home-Swap-Home
// Runs on port 3001

import express from 'express';
import cors from 'cors';
import path from 'path';
import { DatabaseManager } from './db.js';
import { NlpStandardizer } from './nlpStandardizer.js';
import { extractHousingPreferences } from '../src/engine/naturalLanguageProcessor.js';
import { AuthEncryptionProtocol } from './authEncryption.js';
import { ai, GEMINI_MODEL, Type, generateText, aiErrorResponse } from './ai.js';
import { registerLiveRoutes } from './liveApi.js';
import { registerShareRoutes } from './shareListing.js';
import { registerDownloadRoutes } from './downloadPage.js';
import {
  securityHeaders, captureRawBody, requireAppSignature, requireUser, optionalUser, requireSelf, requireAdmin,
  requireSignedUpload, signUploadsInJson, rateLimit, validateIds, sanitizeBody, aiBudget
} from './security.js';

const app = express();
const PORT = process.env.PORT || 3001;
// Localhost only by default; set HOST=0.0.0.0 only when LAN access is approved
const HOST = process.env.HOST || '127.0.0.1';

app.disable('x-powered-by');
// Behind the Cloudflare tunnel every request arrives from 127.0.0.1; trust its forwarded client address
// so rate limits apply per real visitor instead of to everyone at once
app.set('trust proxy', 'loopback');
app.use(securityHeaders);
// One line per API or upload request (no bodies, no tokens): makes failed sign-ups traceable
app.use((req, res, next) => {
  if (!req.path.startsWith('/api/') && !req.path.startsWith('/uploads')) return next();
  const t0 = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - t0;
    const len = req.get('content-length');
    console.log(`${new Date().toISOString()} ${req.ip} ${req.method} ${req.path} ${res.statusCode} ${ms}ms${len ? ` in=${Math.round(len / 1024)}KB` : ''}`);
  });
  res.on('close', () => {
    if (!res.writableFinished) console.log(`${new Date().toISOString()} ${req.ip} ${req.method} ${req.path} ABORTED by client after ${Date.now() - t0}ms`);
  });
  next();
});
// Only the Android app (file:// origin "null") and the local dev web app may call the API from a browser engine
app.use(cors({
  origin: (origin, cb) => cb(null, !origin || ['null', 'http://localhost:5173', 'http://127.0.0.1:5173'].includes(origin)),
  allowedHeaders: ['Content-Type', 'Authorization', 'X-HSH-Ts', 'X-HSH-Nonce', 'X-HSH-Sig'],
  methods: ['GET', 'POST', 'PATCH']
}));

// Public, unauthenticated liveness check (Docker healthcheck)
app.get('/healthz', (req, res) => res.type('text').send('ok'));

// Body parsers keep the raw bytes so the app signature can cover the body
app.use('/api/uploads', express.raw({ type: 'image/*', limit: '12mb' }));
app.use(express.json({ limit: '1mb', verify: captureRawBody }));
// Express 5 leaves req.body undefined when a request has no JSON body
app.use((req, res, next) => {
  if (req.body === undefined) req.body = {};
  next();
});

// Photos: only through signed, expiring URLs handed out in API responses
app.use('/uploads', requireSignedUpload);

// Admin data is admin-only (password), everything else under /api needs the app signature
const ADMIN_API = /^\/api\/(admin|ml)\//;
const isAdminApi = (req) => ADMIN_API.test(req.path) || (req.method === 'GET' && req.path === '/api/events');
// Endpoints the app calls before the user has an account
const PRE_AUTH = [
  ['GET', /^\/api\/health$/], ['POST', /^\/api\/auth\/demo-sso$/], ['POST', /^\/api\/verify\/email$/],
  ['GET', /^\/api\/geo\/(search|reverse)$/], ['GET', /^\/api\/properties$/], ['POST', /^\/api\/ai\/(extract-wants|describe)$/],
  ['POST', /^\/api\/uploads$/], ['GET', /^\/api\/share\/[\w-]+$/], ['POST', /^\/api\/users\/signup$/]
];
const isPreAuth = (req) => PRE_AUTH.some(([m, re]) => m === req.method && re.test(req.path));

app.use('/api', rateLimit({ windowMs: 60 * 1000, max: 300, name: 'api' }));
app.use('/api/users/signup', rateLimit({ windowMs: 10 * 60 * 1000, max: 10, name: 'signup' }));
app.use('/api/ai', rateLimit({ windowMs: 60 * 1000, max: 30, name: 'ai' }));
app.use('/api/ai', aiBudget);
app.use(['/admin', '/metrics'], rateLimit({ windowMs: 10 * 60 * 1000, max: 30, name: 'admin' }));
app.use('/api/uploads', rateLimit({ windowMs: 10 * 60 * 1000, max: 80, name: 'uploads' }));
app.use((req, res, next) => {
  if (!req.path.startsWith('/api/')) return next();
  if (isAdminApi(req)) return requireAdmin(req, res, next);
  requireAppSignature(req, res, (err) => {
    if (err) return next(err);
    sanitizeBody(req, res, () => validateIds(req, res, () => signUploadsInJson(req, res, () =>
      (isPreAuth(req) ? optionalUser : requireUser)(req, res, next))));
  });
});
// /api/users/:id and its sub-routes belong to that user only
app.use('/api/users/:id', (req, res, next) => (req.params.id === 'signup' ? next() : requireSelf(req, res, next)));

const db = new DatabaseManager();

// 0. Root Endpoint - API Status Dashboard & Direct APK Download
app.get('/admin-console', requireAdmin, (req, res) => {
  if (req.headers.accept && req.headers.accept.includes('application/json')) {
    return res.json({
      service: 'Home-Swap-Home Backend API',
      status: 'ONLINE',
      version: '1.0.0',
      database: 'SQLite3 Native',
      endpoints: {
        health: '/api/health',
        properties: '/api/properties',
        auth: {
          register: 'POST /api/auth/register',
          login: 'POST /api/auth/login',
          sso: 'POST /api/auth/demo-sso'
        },
        nlpStandardize: 'POST /api/nlp/standardize',
        swapsSwipe: 'POST /api/swaps/swipe',
        adminMetrics: '/api/admin/metrics',
        liveEvents: '/api/events',
        mlDataset: '/api/ml/dataset',
        apkDownload: '/home-swap-home.apk'
      },
      frontendUrl: 'http://localhost:5173'
    });
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Home-Swap-Home — API Server</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
      <style>
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: #f8fafc;
          color: #0f172a;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 24px;
          box-sizing: border-box;
        }
        .card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          padding: 40px;
          max-width: 650px;
          width: 100%;
        }
        .header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }
        .logo-badge {
          background: #FD3752;
          color: white;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 13px;
        }
        h1 { margin: 0; font-size: 22px; color: #0f172a; font-weight: 700; }
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ecfdf5;
          color: #059669;
          border: 1px solid #a7f3d0;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .dot { width: 8px; height: 8px; border-radius: 50%; background: #10B981; }
        p { color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px; }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }
        .btn {
          display: block;
          text-align: center;
          background: #f1f5f9;
          color: #334155;
          padding: 12px 14px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          border: 1px solid #e2e8f0;
          transition: all 0.2s ease;
        }
        .btn:hover {
          background: #fff1f2;
          border-color: #fecdd3;
          color: #be123c;
        }
        .cta-box {
          display: flex;
          gap: 12px;
          margin-top: 24px;
          flex-wrap: wrap;
        }
        .btn-primary {
          flex: 1;
          background: #FD3752;
          color: white;
          font-weight: 600;
          border: none;
          padding: 14px 18px;
          box-shadow: 0 4px 10px rgba(253, 55, 82, 0.2);
        }
        .btn-primary:hover {
          background: #e11d48;
          color: white;
          border-color: #e11d48;
          box-shadow: 0 6px 15px rgba(253, 55, 82, 0.3);
        }
        .btn-teal {
          flex: 1;
          background: #0f172a;
          color: white;
          font-weight: 600;
          border: none;
          padding: 14px 18px;
        }
        .btn-teal:hover {
          background: #334155;
          color: white;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <span class="logo-badge">HOME-SWAP-HOME</span>
          <h1>Backend API Dashboard</h1>
        </div>
        <div class="status-pill">
          <div class="dot"></div>
          OPERATIONAL · PORT 3001 · SQLite3 Native
        </div>
        <p>
          Welcome to the <strong>Home-Swap-Home Core API & Bilateral ML Backend</strong>. The SQLite database is seeded with 16 multi-city properties, PBKDF2/AES-256-GCM encryption endpoints, and real-time telemetry streaming.
        </p>
        <div class="grid">
          <a class="btn" href="/admin" target="_blank" style="background:#fff1f2; border-color:#fecdd3; color:#be123c; font-weight:700;">Admin Dashboard (UI)</a>
          <a class="btn" href="/api/health" target="_blank">/api/health</a>
          <a class="btn" href="/api/properties" target="_blank">/api/properties (16)</a>
          <a class="btn" href="/api/admin/metrics?format=json" target="_blank">/api/admin/metrics (JSON)</a>
          <a class="btn" href="/api/admin/swaps" target="_blank">/api/admin/swaps</a>
          <a class="btn" href="/api/events" target="_blank">/api/events (Logs)</a>
        </div>
        <div class="cta-box">
          <a class="btn btn-primary" href="http://localhost:5173" target="_blank">Open Web App (:5173)</a>
          <a class="btn" href="/admin" style="background:#FD3752; color:white; border:none; padding:14px 18px; font-weight:600; text-align:center; flex:1;">Admin Metrics UI</a>
          <a class="btn btn-teal" href="/home-swap-home.apk">Download APK</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Public download page and APK (the only public surface besides shared listing pages)
registerDownloadRoutes(app);

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'home-swap-home-api', port: PORT, db: 'sqlite3-native' });
});

// 1c. "Continue with us" SSO One-Tap Handshake
app.post('/api/auth/demo-sso', (req, res) => {
  const { ssoSource = 'demo_account' } = req.body;

  // Generate AES-256-GCM encrypted verification seal
  const docSeal = AuthEncryptionProtocol.encryptDocument({
    preApprovedNoc: true,
    tenancyId: 'HSH-TENANCY-BLR-8921',
    irisConfidence: '99.4%',
    landlordConsent: true
  });

  const token = AuthEncryptionProtocol.generateSessionToken({
    userId: 'user-current-001',
    authProvider: 'demo_sso',
    verifiedTenancy: true
  });

  db.logEvent('db_mutation', 'DemoSSO', {
    action: 'ONE_TAP_LOGIN_SYNC',
    user: 'Aditya Sharma',
    importedListing: 'Sunlit 2BHK with Lush Balcony & Work Pod (Koramangala)'
  });

  res.json({
    success: true,
    token,
    ssoProvider: 'Demo account (no external provider)',
    verifiedUser: {
      id: 'user-current-001',
      name: 'Aditya Sharma',
      role: 'Staff Software Engineer',
      email: 'aditya.sharma@techcorp.in',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      verifiedStatus: {
        isVerified: true,
        badge: 'Home-Swap-Home Verified',
        irisScore: '99.4%',
        triPartyNocApproved: true
      },
      hasProperty: {
        title: 'Sunlit 2BHK with Lush Balcony & Work Pod',
        city: 'Bangalore',
        locality: 'Koramangala 4th Block',
        rent: 36500,
        bhk: '2 BHK',
        deposit: 100000
      }
    },
    encryptedVerificationSeal: docSeal.envelope
  });
});

// 2. Get Properties
app.get('/api/properties', (req, res) => {
  // Homes whose owners confirmed a move or swap leave Explore; their data stays in the database
  const properties = db.getAllProperties().filter(p => (p.status || 'active') === 'active');
  db.logEvent('db_mutation', 'PropertiesAPI', { action: 'FETCH_ALL_PROPERTIES', count: properties.length });
  res.json({ success: true, properties });
});

// 4. NLP Standardization Endpoint (Core Requirement)
// Converts user natural language into standard requirements via Gemini
app.post('/api/nlp/standardize', async (req, res) => {
  const { userId = 'user-current-001', text, query } = req.body;
  const inputText = text || query;
  if (!inputText) {
    return res.status(400).json({ success: false, error: 'Text prompt required' });
  }

  let extractedPayload = {};

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: `Extract the housing preferences from this query: "${inputText}"`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              targetCity: { type: Type.STRING },
              bhk: { type: Type.STRING },
              maxRent: { type: Type.INTEGER },
              petFriendly: { type: Type.BOOLEAN },
              standardRequirements: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    value: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });
      extractedPayload = JSON.parse(response.text);
    } catch (e) {
      console.error("Gemini API Error, falling back to mock:", e);
    }
  }

  // Rule-based extraction (same extractor the app uses) fills anything Gemini did not return,
  // and is the whole result when no GEMINI_API_KEY is set
  const ruleBased = extractHousingPreferences(inputText);
  extractedPayload = { ...ruleBased, ...Object.fromEntries(Object.entries(extractedPayload).filter(([, v]) => v !== null && v !== undefined && v !== '')) };
  if (!extractedPayload.standardRequirements) {
    extractedPayload.standardRequirements = [
      extractedPayload.parkingNeeded && { category: 'Parking', value: /\bev\b/i.test(inputText) ? 'EV Charger' : 'Covered Car Parking' },
      extractedPayload.foodPreference && { category: 'Food', value: extractedPayload.foodPreference },
      extractedPayload.furnishing && { category: 'Furnishing', value: extractedPayload.furnishing },
      extractedPayload.noiseLevel && { category: 'Noise', value: extractedPayload.noiseLevel }
    ].filter(Boolean);
  }

  // Fetch current preferences to update db
  const currentPrefs = db.getUserPreferences(userId) || {
    target_city: 'Pune',
    bhk: '2 BHK',
    max_rent: 40000,
    standard_requirements: {},
    custom_criteria: []
  };

  const updatedStandard = { ...(currentPrefs.standard_requirements || {}) };
  const updatedCustom = [...(currentPrefs.custom_criteria || [])];

  if (extractedPayload.standardRequirements) {
      for (const item of extractedPayload.standardRequirements) {
        updatedStandard[item.category] = item.value;
      }
  }
  updatedCustom.push(inputText.trim());

  db.updateUserPreferences(userId, {
    ...currentPrefs,
    target_city: extractedPayload.targetCity || currentPrefs.target_city,
    bhk: extractedPayload.bhk || currentPrefs.bhk,
    max_rent: extractedPayload.maxRent || currentPrefs.max_rent,
    standard_requirements: updatedStandard,
    custom_criteria: updatedCustom
  });

  db.logEvent('ml_inference', 'BilateralRanker', {
    trigger: 'CRITERIA_UPDATED',
    standardRequirementCount: Object.keys(updatedStandard).length,
    status: 'DECK_RECALCULATED'
  });

  res.json({
    success: true,
    payload: extractedPayload,
    allStandardRequirements: updatedStandard
  });
});

// 5. Swiping, matching, chat, OTP swap confirmation and the assistant live in liveApi.js
registerShareRoutes(app, db);
registerLiveRoutes(app, db, {
  geocode: async (q) => {
    const results = await nominatim(`search?format=jsonv2&addressdetails=1&countrycodes=in&limit=1&q=${encodeURIComponent(q)}`);
    return results[0] ? toPlace(results[0]) : null;
  }
});

// 5b. Geocoding via OpenStreetMap Nominatim (no key). Proxied so the app sends one
// identifying User-Agent, and cached to respect Nominatim's 1 request/second policy.
const geoCache = new Map();
async function nominatim(pathAndQuery) {
  if (geoCache.has(pathAndQuery)) return geoCache.get(pathAndQuery);
  const res = await fetch(`https://nominatim.openstreetmap.org/${pathAndQuery}`, {
    headers: { 'User-Agent': 'HomeSwapHome-AIThon/1.0 (local prototype)', 'Accept-Language': 'en' }
  });
  if (!res.ok) throw new Error(`Nominatim HTTP ${res.status}`);
  const data = await res.json();
  geoCache.set(pathAndQuery, data);
  return data;
}

// Map a geocoder address to the city names the swap engine uses
function swapCityFromAddress(addr = {}) {
  const raw = `${addr.city || ''} ${addr.town || ''} ${addr.state_district || ''} ${addr.county || ''} ${addr.state || ''}`.toLowerCase();
  if (/bengaluru|bangalore/.test(raw)) return 'Bangalore';
  if (/mumbai|thane|navi mumbai/.test(raw)) return 'Mumbai';
  if (/pune|pimpri/.test(raw)) return 'Pune';
  if (/hyderabad|rangareddy|secunderabad/.test(raw)) return 'Hyderabad';
  if (/delhi|gurugram|gurgaon|noida|gautam buddha nagar|ghaziabad|faridabad/.test(raw)) return 'Delhi NCR';
  if (/chennai/.test(raw)) return 'Chennai';
  if (/kolkata/.test(raw)) return 'Kolkata';
  if (/ahmedabad/.test(raw)) return 'Ahmedabad';
  return addr.city || addr.town || addr.state_district || addr.state || '';
}

function toPlace(r) {
  const a = r.address || {};
  return {
    name: r.name || a.suburb || a.neighbourhood || a.city || r.display_name.split(',')[0],
    displayName: r.display_name,
    lat: Number(r.lat),
    lng: Number(r.lon),
    locality: a.suburb || a.neighbourhood || a.city_district || a.village || a.town || r.name || '',
    city: swapCityFromAddress(a),
    state: a.state || ''
  };
}

app.get('/api/geo/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.status(400).json({ success: false, error: 'Query required' });
  try {
    const results = await nominatim(`search?format=jsonv2&addressdetails=1&countrycodes=in&limit=8&q=${encodeURIComponent(q)}`);
    // Only accept results whose own name is the place the user typed (city words at the end are
    // context, not part of the name). A road or an office that merely shares a word is rejected,
    // so "New Noida" is not silently turned into "Noida" and the user gets asked instead.
    // Named landmarks (a metro station, a mall) count when the name matches.
    const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const cityWords = /(\s(pune|mumbai|bombay|bangalore|bengaluru|hyderabad|delhi|ncr|chennai|kolkata|ahmedabad|india))+$/;
    const core = norm(q).replace(cityWords, '').trim();
    const places = results.filter(r => {
      const name = norm(r.name || r.display_name.split(',')[0]);
      return name && core && (name.includes(core) || core.includes(name));
    });
    res.json({ success: true, places: places.slice(0, 5).map(toPlace) });
  } catch (e) {
    res.status(502).json({ success: false, error: 'Location search is unavailable right now' });
  }
});

app.get('/api/geo/reverse', async (req, res) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return res.status(400).json({ success: false, error: 'lat and lng required' });
  try {
    const r = await nominatim(`reverse?format=jsonv2&addressdetails=1&zoom=16&lat=${lat.toFixed(5)}&lon=${lng.toFixed(5)}`);
    res.json({ success: true, place: toPlace(r) });
  } catch (e) {
    res.status(502).json({ success: false, error: 'Could not look up this location' });
  }
});

// 5c. Gemini-backed text generation (listing descriptions, chat summaries, draft documents)
app.post('/api/ai/describe', async (req, res) => {
  const { title, city, locality, bhk, rent, furnishing, notes } = req.body;
  const prompt = `Write a warm, factual rental listing description (60-90 words, plain text, no emojis, no headings) for a house-swap app in India.
Only use these facts; do not invent amenities.
Title: ${title || 'not given'}
Location: ${locality || ''}, ${city || ''}
Configuration: ${bhk || ''}
Monthly rent: ${rent ? `Rs ${rent}` : 'not given'}
Furnishing: ${furnishing || 'not given'}
Owner's notes: ${notes || 'none'}`;
  try {
    res.json({ success: true, description: await generateText(prompt) });
  } catch (e) {
    aiErrorResponse(res, e);
  }
});

app.post('/api/ai/chat-assist', async (req, res) => {
  const { messages = [], mode = 'summary', draftType = '', participants = {} } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ success: false, error: 'There are no messages to work with yet' });
  }
  const transcript = messages.slice(-60).map(m => `${m.author || m.sender}: ${m.text}`).join('\n');
  const who = `${participants.user || 'User'} and ${participants.other || 'their swap partner'}`;
  const prompt = mode === 'draft'
    ? `You help two people swap rental homes in India. Using only what was agreed in this chat between ${who}, write a clear draft "${draftType}".
Use short numbered sections in plain text, no emojis. Put [to be confirmed] wherever the chat did not settle a detail. Add a one-line note at the end that this is a draft, not legal advice.

Chat:
${transcript}`
    : `Summarise this house-swap chat between ${who} in plain text, no emojis:
1. What is agreed (bullets)
2. Open questions (bullets)
3. Next steps with owner (bullets)
Keep it under 150 words and only use facts from the chat.

Chat:
${transcript}`;
  try {
    res.json({ success: true, text: await generateText(prompt) });
  } catch (e) {
    aiErrorResponse(res, e);
  }
});

// 6. Generic Event Logging from Frontend
app.post('/api/events/log', (req, res) => {
  const { eventType, source, payload } = req.body;
  db.logEvent(eventType || 'ui_interaction', source || 'WebClient', payload || {});
  res.json({ success: true });
});

// 7. Recent Events Stream for Live Console Window
app.get('/api/events', (req, res) => {
  const limit = parseInt(req.query.limit || '50', 10);
  const events = db.getRecentEvents(limit);
  res.json({ success: true, events });
});

function renderAdminDashboardHtml(metrics, swaps, events) {
  const swapRows = (swaps || []).map(s => `
    <tr>
      <td style="font-family:monospace; font-weight:600; color:#FD3752;">${s.id}</td>
      <td><strong>${s.user_a_name}</strong> (${s.user_a_city}) ⇄ <strong>${s.user_b_name}</strong> (${s.user_b_city})</td>
      <td>${s.prop_a_locality} ⇄ ${s.prop_b_locality}</td>
      <td><span class="badge badge-success">${s.bilateral_score}% Match</span></td>
      <td><span class="badge badge-blue">Stage ${s.stage} · ${s.status}</span></td>
      <td style="color:#64748B;">${s.match_date || 'Active'}</td>
    </tr>
  `).join('') || `<tr><td colspan="6" style="text-align:center; color:#94a3b8; padding:20px;">No active swaps yet</td></tr>`;

  const eventLines = (events || []).slice(0, 15).map(e => {
    let payload = '';
    try {
      const p = JSON.parse(e.payload_json);
      payload = p.action || p.trigger || JSON.stringify(p);
    } catch(err) {
      payload = e.payload_json || '';
    }
    const time = (e.timestamp || '').split(' ')[1] || e.timestamp;
    return `
      <div class="log-line">
        <span class="log-time">${time}</span>
        <span class="log-module">[${e.source || 'SYS'}]</span>
        <span class="log-action">${e.event_type || 'EVENT'}</span>
        <span class="log-msg">${payload}</span>
      </div>
    `;
  }).join('');

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Home-Swap-Home — Admin Metrics & Telemetry</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
      <style>
        :root {
          --hsh-red: #FD3752;
          --hsh-red-dark: #E11D48;
          --hsh-red-light: #FFF1F2;
          --slate-900: #0F172A;
          --slate-700: #334155;
          --slate-500: #64748B;
          --slate-200: #E2E8F0;
          --slate-50: #F8FAFC;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: 'Inter', -apple-system, sans-serif;
          background: var(--slate-50);
          color: var(--slate-900);
          line-height: 1.5;
          padding: 32px 24px;
        }
        .admin-container {
          max-width: 1120px;
          margin: 0 auto;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--slate-200);
          flex-wrap: wrap;
          gap: 16px;
        }
        .brand-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-badge {
          background: var(--hsh-red);
          color: white;
          font-weight: 700;
          font-size: 13px;
          padding: 5px 12px;
          border-radius: 6px;
          letter-spacing: 0.5px;
        }
        .admin-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--slate-900);
        }
        .status-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ECFDF5;
          color: #059669;
          border: 1px solid #A7F3D0;
          padding: 3px 9px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 600;
        }
        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10B981;
        }
        .header-actions {
          display: flex;
          gap: 10px;
          align-items: center;
          flex-wrap: wrap;
        }
        .btn {
          padding: 9px 15px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid var(--slate-200);
          background: white;
          color: var(--slate-700);
          transition: all 0.2s ease;
        }
        .btn:hover {
          background: var(--hsh-red-light);
          border-color: var(--hsh-red);
          color: var(--hsh-red-dark);
        }
        .btn-red {
          background: var(--hsh-red);
          color: white;
          border-color: var(--hsh-red);
        }
        .btn-red:hover {
          background: var(--hsh-red-dark);
          color: white;
        }
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }
        .kpi-card {
          background: white;
          border: 1px solid var(--slate-200);
          border-radius: 12px;
          padding: 20px;
          border-top: 3px solid var(--hsh-red);
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .kpi-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.05);
        }
        .kpi-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--slate-500);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .kpi-value {
          font-size: 26px;
          font-weight: 700;
          color: var(--slate-900);
          display: flex;
          align-items: baseline;
          gap: 6px;
        }
        .kpi-sub {
          font-size: 12px;
          color: #059669;
          font-weight: 600;
        }
        .section-card {
          background: white;
          border: 1px solid var(--slate-200);
          border-radius: 12px;
          padding: 22px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .section-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--slate-900);
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        th {
          text-align: left;
          padding: 10px 12px;
          background: var(--slate-50);
          color: var(--slate-500);
          font-weight: 600;
          border-bottom: 1px solid var(--slate-200);
        }
        td {
          padding: 12px;
          border-bottom: 1px solid var(--slate-200);
          color: var(--slate-700);
        }
        tr:last-child td {
          border-bottom: none;
        }
        .badge {
          display: inline-block;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
        }
        .badge-success { background: #ECFDF5; color: #059669; border: 1px solid #A7F3D0; }
        .badge-blue { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
        .log-stream {
          font-family: 'JetBrains Mono', 'SF Mono', monospace;
          font-size: 12px;
          background: #0B0F19;
          color: #E2E8F0;
          padding: 14px;
          border-radius: 8px;
          max-height: 220px;
          overflow-y: auto;
        }
        .log-line {
          padding: 3px 0;
          display: flex;
          gap: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .log-time { color: #64748B; min-width: 65px; }
        .log-module { color: #38BDF8; font-weight: 600; min-width: 80px; }
        .log-action { color: #34D399; min-width: 90px; }
        .log-msg { color: #F1F5F9; word-break: break-all; }
        pre.json-box {
          background: #0B0F19;
          color: #38BDF8;
          padding: 14px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 12px;
          max-height: 200px;
          overflow-y: auto;
        }
      </style>
    </head>
    <body>
      <div class="admin-container">
        <!-- Header -->
        <header class="admin-header">
          <div class="brand-group">
            <span class="brand-badge">HOME-SWAP-HOME</span>
            <div>
              <h1 class="admin-title">Admin Metrics & Telemetry</h1>
              <div style="font-size:12px; color:var(--slate-500); margin-top:2px;">
                Port 3001 · SQLite3 Native Database Engine
              </div>
            </div>
            <span class="status-tag">
              <span class="status-dot"></span>
              Live Backend
            </span>
          </div>

          <div class="header-actions">
            <a class="btn btn-red" href="http://localhost:5173" target="_blank">
              Open Web App (:5173) →
            </a>
            <a class="btn" href="/home-swap-home.apk">
              Download APK
            </a>
            <a class="btn" href="/api/admin/metrics?format=json" target="_blank">
              Raw JSON API
            </a>
            <button class="btn" onclick="window.location.reload();">
              Refresh
            </button>
          </div>
        </header>

        <!-- KPI Metrics Grid -->
        <section class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Properties Seeded</div>
            <div class="kpi-value">${metrics.totalProperties || 16}</div>
            <div class="kpi-sub">Across 4 metro cities</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Registered Users</div>
            <div class="kpi-value">${metrics.totalUsers || 16}</div>
            <div class="kpi-sub">PBKDF2/AES-256 Secured</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Successful Swaps</div>
            <div class="kpi-value">${metrics.totalSuccessfulMatches || 1}</div>
            <div class="kpi-sub">Mutual bilateral match</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Bilateral Match Rate</div>
            <div class="kpi-value">${metrics.bilateralMatchRate}</div>
            <div class="kpi-sub">Vectorized score > 85%</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Avg Quality Score</div>
            <div class="kpi-value">${metrics.avgBilateralScore == null ? "No matches yet" : metrics.avgBilateralScore + " / 100"}</div>
            <div class="kpi-sub">NLP + Amenities + Commute</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Zero-Vacancy NOCs</div>
            <div class="kpi-value">${metrics.zeroVacancyNocCount || 1}</div>
            <div class="kpi-sub">Tri-party landlord certified</div>
          </div>
        </section>

        <!-- Active Swaps Table -->
        <section class="section-card">
          <div class="section-header">
            <h2 class="section-title">Active Bilateral Swaps</h2>
            <span style="font-size:12px; color:var(--slate-500);">Live SQLite Database State</span>
          </div>
          <div style="overflow-x:auto;">
            <table>
              <thead>
                <tr>
                  <th>Swap ID</th>
                  <th>Participants</th>
                  <th>Locations</th>
                  <th>Match Score</th>
                  <th>Pipeline Stage</th>
                  <th>Timeline</th>
                </tr>
              </thead>
              <tbody>
                ${swapRows}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Live Telemetry Stream -->
        <section class="section-card">
          <div class="section-header">
            <h2 class="section-title">Recent Telemetry & Event Stream</h2>
            <span style="font-size:12px; color:var(--slate-500);">Auto-refreshes periodically</span>
          </div>
          <div class="log-stream" id="log-stream-box">
            ${eventLines}
          </div>
        </section>

        <!-- JSON Metric Payload -->
        <section class="section-card">
          <div class="section-header">
            <h2 class="section-title">Backend JSON Payload (/api/admin/metrics)</h2>
            <a class="btn" href="/api/admin/metrics?format=json" target="_blank" style="padding:4px 10px; font-size:11px;">Inspect Endpoint</a>
          </div>
          <pre class="json-box">${JSON.stringify({ success: true, metrics }, null, 2)}</pre>
        </section>
      </div>

      <script>
        // Periodic background poll for live telemetry updates
        setInterval(async () => {
          try {
            const res = await fetch('/api/events?limit=15');
            const data = await res.json();
            if (data.success && data.events) {
              const box = document.getElementById('log-stream-box');
              if (box) {
                box.innerHTML = data.events.map(e => {
                  let payload = '';
                  try {
                    const p = JSON.parse(e.payload_json);
                    payload = p.action || p.trigger || JSON.stringify(p);
                  } catch(err) {
                    payload = e.payload_json || '';
                  }
                  const time = (e.timestamp || '').split(' ')[1] || e.timestamp;
                  return '<div class="log-line">' +
                    '<span class="log-time">' + time + '</span>' +
                    '<span class="log-module">[' + (e.source || 'SYS') + ']</span>' +
                    '<span class="log-action">' + (e.event_type || 'EVENT') + '</span>' +
                    '<span class="log-msg">' + payload + '</span>' +
                    '</div>';
                }).join('');
              }
            }
          } catch(e) {}
        }, 4000);
      </script>
    </body>
    </html>
  `;
}

// 8. Admin Dashboard UI & Metrics
app.get(['/admin', '/metrics'], requireAdmin, (req, res) => {
  const metrics = db.getAdminMetrics();
  const swaps = db.getAllSwaps();
  const events = db.getRecentEvents(15);
  res.send(renderAdminDashboardHtml(metrics, swaps, events));
});

// 8b. Admin Metrics API (supports ?format=json or content-negotiated UI)
app.get('/api/admin/metrics', (req, res) => {
  const metrics = db.getAdminMetrics();
  const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
  const explicitJson = req.query.format === 'json' || (req.headers.accept && req.headers.accept.includes('application/json') && !acceptsHtml);

  if (acceptsHtml && !explicitJson) {
    const swaps = db.getAllSwaps();
    const events = db.getRecentEvents(15);
    return res.send(renderAdminDashboardHtml(metrics, swaps, events));
  }

  res.json({ success: true, metrics });
});

// 9. Admin Active Swaps List
app.get('/api/admin/swaps', (req, res) => {
  const swaps = db.getAllSwaps();
  res.json({ success: true, swaps });
});

// 10. ML Training Dataset Exporter
app.get('/api/ml/dataset', (req, res) => {
  const dataset = db.getMlDataset();
  res.json({
    success: true,
    totalSamples: dataset.length,
    dataset
  });
});

// Errors always answer in JSON with a plain message (no stack traces to the client)
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err && err.type === 'entity.too.large') return res.status(413).json({ success: false, code: 'TOO_LARGE', error: 'That file is too large. Use a smaller photo.' });
  if (err && (err.type === 'entity.parse.failed' || err.status === 400)) return res.status(400).json({ success: false, code: 'BAD_INPUT', error: 'The request could not be read.' });
  console.error('[error]', req.method, req.path, err && err.message);
  res.status(500).json({ success: false, code: 'SERVER_ERROR', error: 'Something went wrong on our side. Try again.' });
});

app.listen(PORT, HOST, () => {
  console.log(`[Home-Swap-Home Backend API] Listening on http://${HOST}:${PORT}`);
});
