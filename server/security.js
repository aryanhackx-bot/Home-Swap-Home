// Backend lockdown for LAN / Docker deployment.
//
// 1. App signature: every /api request must be signed by the Home-Swap-Home app.
//    sig = HMAC-SHA256(APP_SIGNING_KEY, METHOD \n PATH?QUERY \n TIMESTAMP \n NONCE \n SHA256(BODY))
//    The key lives in the APK's Java layer (not the web bundle). Requests older than 5 minutes
//    or reusing a nonce are rejected (no replay).
// 2. User session: user-scoped endpoints need a Bearer token issued at sign-up. The user id is
//    taken from the token and overrides any userId in the body or query, so nobody can act as
//    another user.
// 3. Uploaded photos are only served through signed, expiring URLs.
// 4. Admin pages need ADMIN_TOKEN. Rate limits, input validation and security headers throughout.

import crypto from 'crypto';
import { AuthEncryptionProtocol } from './authEncryption.js';

const APP_SIGNING_KEY = process.env.APP_SIGNING_KEY || '';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';
const URL_SECRET = crypto.createHash('sha256').update(`uploads:${process.env.AUTH_SECRET_KEY || APP_SIGNING_KEY}`).digest();
const MAX_SKEW_MS = 5 * 60 * 1000;
const UPLOAD_URL_TTL_S = 7 * 24 * 3600;

if (!APP_SIGNING_KEY || APP_SIGNING_KEY.length < 32) {
  console.error('[security] APP_SIGNING_KEY is missing or too short: every /api request will be refused.');
}
if (!process.env.AUTH_SECRET_KEY) {
  console.error('[security] AUTH_SECRET_KEY is not set: session tokens use a built-in default. Set it in .env.');
}

const sha256hex = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const safeEqual = (a, b) => {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
};

function deny(res, status, code, message) {
  return res.status(status).json({ success: false, code, error: message });
}

// ---------- Body capture (needed to verify the body hash) ----------

export function captureRawBody(req, res, buf) {
  req.rawBody = buf;
}

// ---------- 1. App signature ----------

const seenNonces = new Map();
setInterval(() => {
  const cutoff = Date.now() - MAX_SKEW_MS * 2;
  for (const [n, t] of seenNonces) if (t < cutoff) seenNonces.delete(n);
}, 60 * 1000).unref();

export function signRequest(key, method, pathAndQuery, ts, nonce, bodyHash) {
  return crypto.createHmac('sha256', key).update(`${method.toUpperCase()}\n${pathAndQuery}\n${ts}\n${nonce}\n${bodyHash}`).digest('hex');
}

export function requireAppSignature(req, res, next) {
  if (!APP_SIGNING_KEY || APP_SIGNING_KEY.length < 32) return deny(res, 503, 'SERVER_NOT_CONFIGURED', 'Server signing key is not configured');
  const ts = Number(req.get('X-HSH-Ts'));
  const nonce = String(req.get('X-HSH-Nonce') || '');
  const sig = String(req.get('X-HSH-Sig') || '');
  if (!ts || !/^[A-Za-z0-9_-]{16,64}$/.test(nonce) || !/^[a-f0-9]{64}$/.test(sig)) {
    return deny(res, 401, 'APP_SIGNATURE_REQUIRED', 'This API is only available to the Home-Swap-Home app');
  }
  if (Math.abs(Date.now() - ts) > MAX_SKEW_MS) return deny(res, 401, 'SIGNATURE_EXPIRED', 'Request expired. Check the phone clock.');
  if (seenNonces.has(nonce)) return deny(res, 401, 'REPLAYED_REQUEST', 'Request already used');
  const body = req.rawBody || (Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0));
  const expected = signRequest(APP_SIGNING_KEY, req.method, req.originalUrl, ts, nonce, sha256hex(body));
  if (!safeEqual(sig, expected)) return deny(res, 401, 'BAD_SIGNATURE', 'Invalid app signature');
  seenNonces.set(nonce, Date.now());
  next();
}

// ---------- 2. User session ----------

function readToken(req) {
  const h = req.get('Authorization') || '';
  const m = h.match(/^Bearer\s+([A-Za-z0-9_\-.]{20,2048})$/);
  if (!m) return null;
  const payload = AuthEncryptionProtocol.verifySessionToken(m[1]);
  return payload && payload.userId ? payload : null;
}

// Attaches req.auth when a valid token is present; never rejects
export function optionalUser(req, res, next) {
  req.auth = readToken(req);
  next();
}

// Rejects without a valid token; binds userId from the token into body and query
export function requireUser(req, res, next) {
  const auth = readToken(req);
  if (!auth) return deny(res, 401, 'AUTH_REQUIRED', 'Sign in to continue');
  req.auth = auth;
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) req.body.userId = auth.userId;
  // Express 5 exposes req.query through a getter; replace it with a copy carrying the token's user
  const q = { ...req.query, userId: auth.userId };
  Object.defineProperty(req, 'query', { value: q, writable: true, configurable: true });
  next();
}

// For /api/users/:id routes: the id in the path must be the signed-in user
export function requireSelf(req, res, next) {
  if (!req.auth || req.params.id !== req.auth.userId) return deny(res, 403, 'FORBIDDEN', 'You can only access your own account');
  next();
}

export function issueUserToken(userId) {
  return AuthEncryptionProtocol.generateSessionToken({ userId, scope: 'swap-user' });
}

// ---------- 3. Signed upload URLs ----------

export function signUploadPath(p) {
  const exp = Math.floor(Date.now() / 1000) + UPLOAD_URL_TTL_S;
  const sig = crypto.createHmac('sha256', URL_SECRET).update(`${p}:${exp}`).digest('hex').slice(0, 40);
  return `${p}?exp=${exp}&sig=${sig}`;
}

// Rewrites every "/uploads/..." string in a JSON response into a signed URL
export function signUploadsInJson(req, res, next) {
  const json = res.json.bind(res);
  const walk = (v) => {
    if (typeof v === 'string') return /^\/uploads\/[\w-]+\.(jpg|png|webp|heic)$/.test(v) ? signUploadPath(v) : v;
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  res.json = (body) => json(walk(body));
  next();
}

export function requireSignedUpload(req, res, next) {
  const exp = Number(req.query.exp);
  const sig = String(req.query.sig || '');
  const p = `/uploads${req.path}`;
  if (!exp || exp < Date.now() / 1000 || !/^[a-f0-9]{40}$/.test(sig)) return res.status(403).send('Forbidden');
  const expected = crypto.createHmac('sha256', URL_SECRET).update(`${p}:${exp}`).digest('hex').slice(0, 40);
  if (!safeEqual(sig, expected)) return res.status(403).send('Forbidden');
  next();
}

// ---------- 4. Admin ----------

export function requireAdmin(req, res, next) {
  if (!ADMIN_TOKEN || ADMIN_TOKEN.length < 16) return res.status(503).send('Admin access is disabled: set ADMIN_TOKEN');
  const h = req.get('Authorization') || '';
  let supplied = '';
  if (h.startsWith('Basic ')) supplied = Buffer.from(h.slice(6), 'base64').toString().split(':').slice(1).join(':');
  else if (h.startsWith('Bearer ')) supplied = h.slice(7);
  if (supplied && safeEqual(supplied, ADMIN_TOKEN)) return next();
  // Only the admin web pages ask the browser for a password; API callers just get a plain 401
  if (!req.path.startsWith('/api/')) res.set('WWW-Authenticate', 'Basic realm="Home-Swap-Home admin", charset="UTF-8"');
  return res.status(401).send('Admin sign-in required');
}

// ---------- Rate limiting (in memory, per key) ----------

export function rateLimit({ windowMs, max, key = (req) => req.ip, name = 'default' }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }, windowMs).unref();
  return (req, res, next) => {
    const k = `${name}:${key(req)}`;
    const now = Date.now();
    const entry = hits.get(k);
    if (!entry || entry.reset < now) {
      hits.set(k, { count: 1, reset: now + windowMs });
      return next();
    }
    entry.count++;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.reset - now) / 1000)));
      return deny(res, 429, 'RATE_LIMITED', 'Too many requests. Try again shortly.');
    }
    next();
  };
}

// ---------- Headers ----------

export function securityHeaders(req, res, next) {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
  });
  res.removeHeader('X-Powered-By');
  next();
}

// ---------- Input validation ----------

const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;

// Validates route params and common id fields before any handler (and any SQL) runs
export function validateIds(req, res, next) {
  // Every path segment (ids, share codes) must be a plain identifier before any handler runs
  for (const seg of req.path.split('/').filter(Boolean)) {
    let decoded;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      return deny(res, 400, 'BAD_INPUT', 'Invalid path');
    }
    if (!ID_RE.test(decoded)) return deny(res, 400, 'BAD_INPUT', 'Invalid path');
  }
  const b = req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body) ? req.body : {};
  for (const k of ['userId', 'candidateId', 'code']) {
    if (b[k] !== undefined && b[k] !== null && !ID_RE.test(String(b[k]))) return deny(res, 400, 'BAD_INPUT', `Invalid ${k}`);
  }
  for (const k of ['userId', 'since', 'limit']) {
    const v = req.query[k];
    if (v !== undefined && !/^[A-Za-z0-9_-]{1,80}$/.test(String(v))) return deny(res, 400, 'BAD_INPUT', `Invalid ${k}`);
  }
  next();
}

// Clamp free-text fields in place (lengths) and reject non-JSON-object bodies
export function limitStrings(obj, max = 4000, depth = 0) {
  if (depth > 6 || !obj || typeof obj !== 'object') return;
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string' && v.length > max) obj[k] = v.slice(0, max);
    else if (v && typeof v === 'object') limitStrings(v, max, depth + 1);
  }
}

export function sanitizeBody(req, res, next) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    if (Array.isArray(req.body)) return deny(res, 400, 'BAD_INPUT', 'Expected a JSON object');
    // Block prototype-pollution keys anywhere in the body
    const bad = /"(__proto__|constructor|prototype)"\s*:/.test(req.rawBody ? req.rawBody.toString() : '');
    if (bad) return deny(res, 400, 'BAD_INPUT', 'Invalid body');
    limitStrings(req.body);
  }
  next();
}


// ---------- Public-exposure guards ----------

// Server-wide daily cap on Gemini calls, so a public link cannot run up the AI bill
const AI_DAILY_CAP = Number(process.env.AI_DAILY_CAP || 3000);
let aiDay = new Date().toDateString();
let aiCalls = 0;
export function aiBudget(req, res, next) {
  const today = new Date().toDateString();
  if (today !== aiDay) {
    aiDay = today;
    aiCalls = 0;
  }
  if (++aiCalls > AI_DAILY_CAP) return deny(res, 429, 'AI_BUDGET', 'The AI assistant is resting for today. Try again tomorrow.');
  next();
}
