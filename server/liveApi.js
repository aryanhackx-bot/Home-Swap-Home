// Live demo API: real sign-ups, photo uploads, likes and mutual matching, chat with AI monitoring,
// swap status with OTP confirmation, subscription plans, and the Gemini-powered swap assistant.

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dns from 'dns/promises';
import express from 'express';
import { generateText, generateJson, aiErrorResponse, Type } from './ai.js';
import { BilateralMatchEngine } from '../src/engine/bilateralMatchEngine.js';
import { extractHousingPreferences } from '../src/engine/naturalLanguageProcessor.js';
import { issueUserToken } from './security.js';

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.resolve('server', 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const MUTUAL_MATCH_THRESHOLD = 75;
const OTP_TTL_MS = 5 * 60 * 1000;
const PLANS = ['free', 'plus', 'elite'];

// Personal details the AI monitor watches for until a draft and an agreement exist
const PERSONAL_DETAIL_PATTERNS = [
  { kind: 'phone number', re: /(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/ },
  { kind: 'email address', re: /[\w.+-]+@[\w-]+\.[\w.]+/ },
  { kind: 'Aadhaar or ID number', re: /\b\d{4}\s?\d{4}\s?\d{4}\b/ },
  { kind: 'bank or UPI detail', re: /\b(upi|ifsc|account number|a\/c)\b|@(ok|ybl|paytm|upi)\b/i },
  { kind: 'home address', re: /\b(flat|house|door)\s*(no\.?|number|#)\s*\w+/i }
];

// Store uploads as bare /uploads/<file> paths (signed fresh on every response); keep https photo URLs
function normalizePhoto(u) {
  if (typeof u !== 'string' || u.startsWith('blob:')) return null;
  const m = u.match(/\/uploads\/[\w-]+\.(jpg|png|webp|heic)/);
  if (m) return m[0];
  return /^https:\/\/[\w.-]+\//.test(u) ? u.slice(0, 500) : null;
}

const hhmm = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });

export function registerLiveRoutes(app, db, { geocode = async () => null } = {}) {
  const sql = db.db;
  const one = (q, ...a) => sql.prepare(q).get(...a);
  const all = (q, ...a) => sql.prepare(q).all(...a);
  const run = (q, ...a) => sql.prepare(q).run(...a);

  app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

  // ---------- Helpers ----------

  const isSeeded = (userId) => /^user-cand-/.test(userId || '');

  function userProfile(userId) {
    const u = one('SELECT * FROM users WHERE id = ?', userId);
    if (!u) return null;
    const prop = one("SELECT * FROM properties WHERE user_id = ? ORDER BY created_at DESC LIMIT 1", userId);
    const pref = one('SELECT * FROM preferences WHERE user_id = ?', userId);
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      avatar: u.avatar,
      swapRole: u.swap_role || 'tenant',
      plan: u.plan || 'free',
      verified: !!(u.kyc_json),
      kyc: u.kyc_json ? JSON.parse(u.kyc_json) : null,
      listingStatus: prop ? prop.status || 'active' : null,
      propertyId: prop ? prop.id : null,
      userHas: prop ? {
        title: prop.title, city: prop.city, locality: prop.locality, lat: prop.lat, lng: prop.lng,
        rent: prop.rent, deposit: prop.deposit, bhk: prop.bhk, sqft: prop.sqft, furnishing: prop.furnishing,
        availableFrom: prop.available_from, description: prop.description || '',
        photos: JSON.parse(prop.photos_json || '[]').map(url => ({ url, source: 'upload' })),
        vibe: JSON.parse(prop.vibe_json || '{}'), furnitureAvailable: JSON.parse(prop.furniture_json || '[]'),
        amenities: JSON.parse(prop.amenities_json || '[]'),
        sectionOrder: prop.section_order_json ? JSON.parse(prop.section_order_json) : null,
        verified: prop.verified
      } : null,
      userWants: pref && pref.wants_json ? JSON.parse(pref.wants_json) : {}
    };
  }

  function candidateFromRow(p) {
    const wants = p.ownerWants || {};
    return {
      id: p.id,
      userHas: { ...p, subLocality: p.sub_locality, furnitureAvailable: p.furniture || [], availableFrom: p.available_from || wants.moveInDate },
      userWants: { targetCity: '', maxRent: 0, ...wants },
      tenant: { name: p.owner_name }
    };
  }

  function addMessage(swapId, senderId, text) {
    const id = `msg-${crypto.randomUUID()}`;
    run('INSERT INTO messages (id, swap_id, sender_id, text, timestamp, created_ms) VALUES (?, ?, ?, ?, ?, ?)', id, swapId, senderId, text, hhmm(), Date.now());
    return id;
  }

  function matchForUser(swapId, userId) {
    const s = one('SELECT * FROM swaps WHERE id = ?', swapId);
    if (!s || (s.user_a_id !== userId && s.user_b_id !== userId)) return null;
    return s;
  }

  function partnerOf(s, userId) {
    return s.user_a_id === userId ? { userId: s.user_b_id, propId: s.prop_b_id } : { userId: s.user_a_id, propId: s.prop_a_id };
  }

  function createMatch(userA, propA, userB, propB, score) {
    const existing = one('SELECT id FROM swaps WHERE (user_a_id = ? AND user_b_id = ?) OR (user_a_id = ? AND user_b_id = ?)', userA, userB, userB, userA);
    if (existing) return existing.id;
    const id = `swap-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`;
    run(`INSERT INTO swaps (id, user_a_id, user_b_id, prop_a_id, prop_b_id, bilateral_score, forward_score, reverse_score, stage, status, match_date, relationship, created_ms)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 2, 'Active Discussion', 'Today', 'deciding', ?)`, id, userA, userB, propA, propB, score, score, score, Date.now());
    const a = one('SELECT name FROM users WHERE id = ?', userA);
    const b = one('SELECT name FROM users WHERE id = ?', userB);
    addMessage(id, 'system', `It's a mutual swap match between ${a?.name || 'you'} and ${b?.name || 'your match'}. Say hello, and keep personal details private until you have a draft agreement.`);
    if (isSeeded(userB)) {
      addMessage(id, userB, `Hi ${(a?.name || '').split(' ')[0] || 'there'}! Your home looks like a great fit for my move. Shall we set up a video walkthrough this week?`);
    }
    db.logEvent('db_mutation', 'SwapsTable', { action: 'MUTUAL_MATCH_RECORDED', swapId: id, userA, userB, score });
    return id;
  }

  // Seeded demo swappers reply automatically; live users reply themselves
  function scheduleSeededReply(swapId, seededUserId, text) {
    const lower = text.toLowerCase();
    let reply = 'Sounds good. My landlord is fine with a swap as long as the NOC comes through Home-Swap-Home.';
    if (/furniture|sofa|table|washing/.test(lower)) reply = 'Yes, I can leave my sofa and washing machine. Can you leave your dining table and bed?';
    else if (/video|walkthrough|tour/.test(lower)) reply = 'Sure, how about tomorrow at 6:30 PM for the video walkthrough?';
    else if (/date|move|november|december|month/.test(lower)) reply = 'That date works for me. Let us both give notice to our landlords this week.';
    else if (/agree|deal|done|confirm|let'?s do/.test(lower)) reply = 'Agreed. Let us go ahead with the swap on those terms.';
    else if (/noc|landlord/.test(lower)) reply = 'I will ask my landlord today and share the NOC once it is signed.';
    setTimeout(() => addMessage(swapId, seededUserId, reply), 1200);
  }

  // AI intent monitor: has the pair reached a casual agreement? Throttled per match.
  const lastIntentCheck = new Map();
  async function checkIntent(swapId) {
    const now = Date.now();
    if (now - (lastIntentCheck.get(swapId) || 0) < 15000) return;
    lastIntentCheck.set(swapId, now);
    const s = one('SELECT * FROM swaps WHERE id = ?', swapId);
    if (!s || s.agreement_reached) return;
    const msgs = all("SELECT sender_id, text FROM messages WHERE swap_id = ? AND sender_id NOT IN ('system', 'ai') ORDER BY created_ms", swapId);
    if (msgs.length < 3) return;
    try {
      const out = await generateJson(
        `Two people are negotiating a rental home swap in India. Read their chat and decide whether they have reached a casual agreement to go ahead with the swap (both clearly agree on doing it and on a move date or terms).
Chat:
${msgs.slice(-30).map(m => `${m.sender_id === s.user_a_id ? 'A' : 'B'}: ${m.text}`).join('\n')}`,
        {
          type: Type.OBJECT,
          properties: {
            agreementReached: { type: Type.BOOLEAN },
            intent: { type: Type.STRING, description: 'One sentence describing where the two stand' }
          },
          required: ['agreementReached', 'intent']
        }
      );
      run('UPDATE swaps SET agreement_reached = ?, intent_summary = ? WHERE id = ?', out.agreementReached ? 1 : 0, out.intent, swapId);
    } catch (e) {
      console.error('[AI intent]', e.message);
    }
  }

  function matchSummary(s, userId) {
    const partner = partnerOf(s, userId);
    const u = one('SELECT id, name, avatar, role, swap_role FROM users WHERE id = ?', partner.userId) || {};
    const prop = db.getAllProperties().find(p => p.id === partner.propId);
    const last = one('SELECT sender_id, text, timestamp FROM messages WHERE swap_id = ? ORDER BY created_ms DESC LIMIT 1', s.id);
    const myOtp = one('SELECT code, expires_ms FROM swap_otps WHERE swap_id = ? AND user_id = ? AND expires_ms > ?', s.id, userId, Date.now());
    const theirOtp = one('SELECT 1 AS pending FROM swap_otps WHERE swap_id = ? AND user_id = ? AND expires_ms > ?', s.id, partner.userId, Date.now());
    return {
      id: s.id,
      relationship: s.relationship || 'deciding',
      draftCreated: !!s.draft_created,
      agreementReached: !!s.agreement_reached,
      intent: s.intent_summary || '',
      cautionActive: !(s.draft_created && s.agreement_reached),
      partner: { id: partner.userId, name: u.name, avatar: u.avatar, role: u.role, swapRole: u.swap_role, isLive: !isSeeded(partner.userId) },
      partnerPropertyId: partner.propId,
      partnerProperty: prop ? { id: prop.id, title: prop.title, locality: prop.locality, city: prop.city, rent: prop.rent, photo: (prop.photos || [])[0] } : null,
      lastMessage: last ? { text: last.text, time: last.timestamp, fromMe: last.sender_id === userId } : null,
      myOtp: myOtp ? { code: myOtp.code, expiresMs: myOtp.expires_ms } : null,
      partnerOtpPending: !!theirOtp
    };
  }

  function setListingsStatus(s, status) {
    run('UPDATE properties SET status = ? WHERE id IN (?, ?)', status, s.prop_a_id, s.prop_b_id);
  }

  // ---------- Accounts ----------

  app.post('/api/verify/email', async (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return res.json({ success: true, valid: false, reason: 'That does not look like an email address.' });
    try {
      const mx = await dns.resolveMx(email.split('@')[1]);
      if (!mx.length) return res.json({ success: true, valid: false, reason: 'That email domain cannot receive mail.' });
      res.json({ success: true, valid: true });
    } catch {
      res.json({ success: true, valid: false, reason: 'That email domain cannot receive mail. Check the spelling.' });
    }
  });

  // Raw image upload for listing photos; returns a URL served from /uploads
  app.post('/api/uploads', express.raw({ type: 'image/*', limit: '12mb' }), (req, res) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) return res.status(400).json({ success: false, error: 'No image received' });
    const b = req.body;
    const isImage = (b[0] === 0xFF && b[1] === 0xD8) || b.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])) ||
      (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') || b.slice(4, 12).toString().startsWith('ftyphei');
    if (!isImage) return res.status(400).json({ success: false, error: 'Only JPEG, PNG, WebP or HEIC photos are accepted' });
    const ext = b[0] === 0x89 ? 'png' : b.slice(0, 4).toString() === 'RIFF' ? 'webp' : b[0] === 0xFF ? 'jpg' : 'heic';
    const name = `${crypto.randomUUID()}.${ext}`;
    fs.writeFileSync(path.join(UPLOAD_DIR, name), req.body);
    res.json({ success: true, url: `/uploads/${name}` });
  });

  // Create (or update, for the Demo SSO account) the user, their listing and their requirements
  app.post('/api/users/signup', async (req, res) => {
    const { user = {}, has = {}, wants = {} } = req.body;
    // Homes typed in by hand get coordinates from their locality, so distance matching works
    if ((has.lat == null || has.lng == null) && has.locality && has.city) {
      try {
        const place = await geocode(`${has.locality}, ${has.city}`);
        if (place) {
          has.lat = place.lat;
          has.lng = place.lng;
        }
      } catch {
        // Keep the listing without coordinates; city matching still applies
      }
    }
    if (!user.name || !has.city || !has.rent) return res.status(400).json({ success: false, error: 'Name, city and rent are required' });
    // An existing account can only be updated by its owner (signed-in token for that user id)
    const existing = user.id && req.auth && req.auth.userId === user.id ? one('SELECT id FROM users WHERE id = ?', user.id) : null;
    const userId = existing ? user.id : `user-live-${Date.now()}`;
    const email = (user.email || `${userId}@swap.local`).toLowerCase();
    const clash = one('SELECT id FROM users WHERE email = ? AND id != ?', email, userId);
    if (clash) return res.status(409).json({ success: false, error: 'An account with this email already exists on this demo. Use a different email.' });

    if (existing) {
      run('UPDATE users SET name = ?, email = ?, phone = ?, city = ?, swap_role = ?, is_live = 1 WHERE id = ?', user.name, email, user.phone || '', has.city, user.swapRole || 'tenant', userId);
    } else {
      run(`INSERT INTO users (id, name, email, phone, role, avatar, city, verified_seal, iris_confidence, swap_role, plan, is_live)
           VALUES (?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, 'free', 1)`, userId, user.name, email, user.phone || '', user.jobTitle || '', user.avatar || null, has.city, user.swapRole || 'tenant');
    }

    const photos = (has.photos || []).map(p => normalizePhoto(typeof p === 'string' ? p : p && p.url)).filter(Boolean);
    const prop = one('SELECT id FROM properties WHERE user_id = ? ORDER BY created_at DESC LIMIT 1', userId);
    const propId = prop ? prop.id : `prop-live-${Date.now()}`;
    const vals = [has.title || `${has.bhk} in ${has.locality}`, has.city, has.locality || '', has.rent, has.deposit || has.rent * 2, has.bhk || '2 BHK', has.sqft || 0,
      has.furnishing || 'Semi Furnished', JSON.stringify(photos), JSON.stringify(has.vibe || {}), JSON.stringify(has.furnitureAvailable || []), JSON.stringify(has.amenities || []),
      has.lat ?? null, has.lng ?? null, has.description || '', JSON.stringify(has.sectionOrder || []), has.availableFrom || wants.moveInDate || null];
    if (prop) {
      run(`UPDATE properties SET title = ?, city = ?, locality = ?, rent = ?, deposit = ?, bhk = ?, sqft = ?, furnishing = ?, photos_json = ?, vibe_json = ?, furniture_json = ?, amenities_json = ?,
           lat = ?, lng = ?, description = ?, section_order_json = ?, available_from = ?, status = 'active' WHERE id = ?`, ...vals, propId);
    } else {
      run(`INSERT INTO properties (title, city, locality, rent, deposit, bhk, sqft, furnishing, photos_json, vibe_json, furniture_json, amenities_json, lat, lng, description, section_order_json, available_from, id, user_id, verified, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'active')`, ...vals, propId, userId);
    }

    const pref = one('SELECT id FROM preferences WHERE user_id = ?', userId);
    const prefVals = [wants.targetCity || '', JSON.stringify(wants.preferredLocalities || []), wants.bhk || has.bhk || '2 BHK', wants.maxRent || 0, JSON.stringify(wants)];
    if (pref) run('UPDATE preferences SET target_city = ?, preferred_localities_json = ?, bhk = ?, max_rent = ?, wants_json = ? WHERE user_id = ?', ...prefVals, userId);
    else run('INSERT INTO preferences (target_city, preferred_localities_json, bhk, max_rent, wants_json, id, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)', ...prefVals, `pref-${userId}`, userId);

    db.logEvent('db_mutation', 'SignUp', { action: existing ? 'PROFILE_UPDATED' : 'USER_SIGNED_UP', userId, propertyId: propId, city: has.city, target: wants.targetCity });
    res.json({ success: true, userId, propertyId: propId, token: issueUserToken(userId), profile: userProfile(userId) });
  });

  app.get('/api/users/:id', (req, res) => {
    const profile = userProfile(req.params.id);
    if (!profile) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, profile });
  });

  // Partial profile updates: plan, verification, card layout, photos, requirements
  app.patch('/api/users/:id', (req, res) => {
    const id = req.params.id;
    if (!one('SELECT id FROM users WHERE id = ?', id)) return res.status(404).json({ success: false, error: 'User not found' });
    const { plan, kyc, sectionOrder, photos, wants } = req.body;
    if (plan) {
      if (!PLANS.includes(plan)) return res.status(400).json({ success: false, error: 'Unknown plan' });
      run('UPDATE users SET plan = ? WHERE id = ?', plan, id);
      db.logEvent('ui_interaction', 'Subscription', { action: 'PLAN_CHANGED', userId: id, plan });
    }
    if (kyc) {
      run('UPDATE users SET kyc_json = ? WHERE id = ?', JSON.stringify(kyc), id);
      run('UPDATE properties SET verified = 1 WHERE user_id = ?', id);
    }
    if (sectionOrder) run('UPDATE properties SET section_order_json = ? WHERE user_id = ?', JSON.stringify(sectionOrder), id);
    if (photos) run('UPDATE properties SET photos_json = ? WHERE user_id = ?', JSON.stringify(photos.map(p => normalizePhoto(typeof p === 'string' ? p : p && p.url)).filter(Boolean).slice(0, 14)), id);
    if (wants) run('UPDATE preferences SET wants_json = ?, target_city = ?, max_rent = ? WHERE user_id = ?', JSON.stringify(wants), wants.targetCity || '', wants.maxRent || 0, id);
    res.json({ success: true, profile: userProfile(id) });
  });

  // ---------- Swiping and matching ----------

  app.post('/api/swaps/swipe', (req, res) => {
    const { userId, candidateId, action, bilateralScore = 0 } = req.body;
    if (!userId || !candidateId || !action) return res.status(400).json({ success: false, error: 'userId, candidateId and action are required' });
    db.logEvent('ui_interaction', 'SwipeDeck', { action, candidateId, userId });
    run('INSERT OR REPLACE INTO likes (user_id, property_id, action, created_ms) VALUES (?, ?, ?, ?)', userId, candidateId, action, Date.now());
    if (action === 'pass') return res.json({ success: true, isMutual: false });

    const target = one('SELECT id, user_id FROM properties WHERE id = ?', candidateId);
    const mine = one("SELECT id FROM properties WHERE user_id = ? ORDER BY created_at DESC LIMIT 1", userId);
    if (!target || !mine) return res.json({ success: true, isMutual: false });

    let isMutual;
    if (isSeeded(target.user_id)) {
      // Seeded swappers stand in for other people: they like back when the fit is strong
      isMutual = action === 'super' || Number(bilateralScore) >= MUTUAL_MATCH_THRESHOLD;
    } else {
      // Live users: mutual only when the other person has already liked this user's home
      isMutual = !!one("SELECT 1 FROM likes WHERE user_id = ? AND property_id = ? AND action != 'pass'", target.user_id, mine.id);
    }
    db.logEvent('ml_inference', 'BilateralModel', { userA: userId, candidate: candidateId, bilateralScore, isMutualMatch: isMutual });
    const matchId = isMutual ? createMatch(userId, mine.id, target.user_id, target.id, Number(bilateralScore) || 90) : null;
    res.json({ success: true, isMutual, matchId });
  });

  app.post('/api/swaps/undo', (req, res) => {
    const { userId, candidateId } = req.body;
    run('DELETE FROM likes WHERE user_id = ? AND property_id = ?', userId, candidateId);
    res.json({ success: true });
  });

  app.get('/api/matches', (req, res) => {
    const userId = String(req.query.userId || '');
    const rows = all('SELECT * FROM swaps WHERE user_a_id = ? OR user_b_id = ? ORDER BY COALESCE(created_ms, 0) DESC', userId, userId);
    res.json({ success: true, matches: rows.map(s => matchSummary(s, userId)) });
  });

  app.get('/api/matches/:id', (req, res) => {
    const s = matchForUser(req.params.id, String(req.query.userId || ''));
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    res.json({ success: true, match: matchSummary(s, String(req.query.userId)) });
  });

  // ---------- Chat ----------

  app.get('/api/matches/:id/messages', (req, res) => {
    const userId = String(req.query.userId || '');
    const s = matchForUser(req.params.id, userId);
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    const since = Number(req.query.since || 0);
    const messages = all('SELECT id, sender_id, text, timestamp, created_ms FROM messages WHERE swap_id = ? AND COALESCE(created_ms, 0) > ? ORDER BY COALESCE(created_ms, 0), rowid', s.id, since)
      .map(m => ({ id: m.id, sender: m.sender_id === userId ? 'user' : ['system', 'ai'].includes(m.sender_id) ? m.sender_id : 'partner', text: m.text, time: m.timestamp, createdMs: m.created_ms || 0 }));
    res.json({ success: true, messages, match: matchSummary(s, userId) });
  });

  app.post('/api/matches/:id/messages', (req, res) => {
    const { userId, text } = req.body;
    const s = matchForUser(req.params.id, userId);
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    const clean = String(text || '').trim().slice(0, 2000);
    if (!clean) return res.status(400).json({ success: false, error: 'Empty message' });

    // AI monitor: flag personal details shared before a draft and an agreement exist
    let warning = null;
    if (!(s.draft_created && s.agreement_reached)) {
      const hit = PERSONAL_DETAIL_PATTERNS.find(p => p.re.test(clean));
      if (hit) warning = `This looks like a ${hit.kind}. Keep personal details private until you have drafted a legal document and agreed on the swap.`;
    }
    addMessage(s.id, userId, clean);
    const partner = partnerOf(s, userId);
    if (isSeeded(partner.userId)) scheduleSeededReply(s.id, partner.userId, clean);
    checkIntent(s.id);
    res.json({ success: true, warning });
  });

  // AI in chat (slash commands and the assist panel). Replies are posted into the chat for both people.
  app.post('/api/matches/:id/ai', async (req, res) => {
    const { userId, mode = 'ask', prompt = '', draftType = '' } = req.body;
    const s = matchForUser(req.params.id, userId);
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    const names = Object.fromEntries(all('SELECT id, name FROM users WHERE id IN (?, ?)', s.user_a_id, s.user_b_id).map(u => [u.id, u.name]));
    const msgs = all("SELECT sender_id, text FROM messages WHERE swap_id = ? AND sender_id NOT IN ('system') ORDER BY created_ms", s.id);
    const transcript = msgs.slice(-60).map(m => `${m.sender_id === 'ai' ? 'AI assistant' : names[m.sender_id] || 'User'}: ${m.text}`).join('\n');
    const who = `${names[s.user_a_id]} and ${names[s.user_b_id]}`;
    const homes = [s.prop_a_id, s.prop_b_id].map(id => db.getAllProperties().find(p => p.id === id)).filter(Boolean)
      .map(p => `${p.owner_name}'s home: ${p.title}, ${p.locality}, ${p.city}, ${p.bhk}, rent Rs ${p.rent}/month, deposit Rs ${p.deposit}`).join('\n');

    const prompts = {
      summary: `Summarise this house-swap chat between ${who} in plain text, no emojis, under 150 words:
1. Agreed so far (bullets)  2. Open questions (bullets)  3. Next steps and who owns them (bullets).
Only use facts from the chat.`,
      draft: `Write a clear draft "${draftType || 'Swap agreement terms'}" for ${who} who are swapping rental homes in India.
Use short numbered sections in plain text, no emojis. Use only what the chat and the listing facts establish; write [to be confirmed] where a detail is not settled. End with one line saying this is a draft, not legal advice, and should be reviewed before signing.`,
      intent: `In 2-3 plain sentences, say where ${who} stand on this swap: are they still deciding, have they casually agreed, and what is blocking them?`,
      ask: `You are the Home-Swap-Home assistant inside a chat between ${who}. Answer the question below helpfully and briefly in plain text, no emojis. Refer to people by name and never guess anyone's gender. Suggest practical next steps for a safe rental swap in India where useful. Do not ask users to share phone numbers, addresses or IDs in chat.
Question from ${names[userId]}: ${prompt}`
    };
    const full = `${prompts[mode] || prompts.ask}

Listings:
${homes}

Chat:
${transcript || '(no messages yet)'}`;
    try {
      const text = await generateText(full);
      const label = mode === 'draft' ? `Draft: ${draftType || 'Swap agreement terms'}\n\n` : mode === 'summary' ? 'Chat summary\n\n' : '';
      addMessage(s.id, 'ai', label + text);
      if (mode === 'draft') run('UPDATE swaps SET draft_created = 1 WHERE id = ?', s.id);
      if (mode === 'intent' || mode === 'draft') {
        lastIntentCheck.delete(s.id);
        await checkIntent(s.id);
      }
      db.logEvent('ml_inference', 'SwapChatAI', { swapId: s.id, mode });
      res.json({ success: true, text, match: matchSummary(one('SELECT * FROM swaps WHERE id = ?', s.id), userId) });
    } catch (e) {
      aiErrorResponse(res, e);
    }
  });

  // ---------- Swap status with OTP confirmation ----------

  app.post('/api/matches/:id/status', (req, res) => {
    const { userId, status } = req.body;
    const s = matchForUser(req.params.id, userId);
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    if (!['deciding', 'moving', 'swapped'].includes(status)) return res.status(400).json({ success: false, error: 'Unknown status' });

    if (status === 'deciding') {
      run("UPDATE swaps SET relationship = 'deciding' WHERE id = ?", s.id);
      run('DELETE FROM swap_otps WHERE swap_id = ?', s.id);
      return res.json({ success: true, match: matchSummary(one('SELECT * FROM swaps WHERE id = ?', s.id), userId) });
    }
    if (status === 'swapped' && s.relationship === 'moving') {
      run("UPDATE swaps SET relationship = 'swapped', stage = 5 WHERE id = ?", s.id);
      setListingsStatus(s, 'swapped');
      addMessage(s.id, 'system', 'Marked as swapped. Congratulations on your move!');
      return res.json({ success: true, match: matchSummary(one('SELECT * FROM swaps WHERE id = ?', s.id), userId) });
    }

    // Moving (or swapping before moving was confirmed) needs both people to exchange a one-time code
    const code = String(crypto.randomInt(100000, 1000000));
    run('INSERT OR REPLACE INTO swap_otps (swap_id, user_id, code, expires_ms) VALUES (?, ?, ?, ?)', s.id, userId, code, Date.now() + OTP_TTL_MS);
    const partner = partnerOf(s, userId);
    addMessage(s.id, 'system', `${one('SELECT name FROM users WHERE id = ?', userId)?.name || 'Your partner'} wants to confirm the move. Exchange the 6-digit code from My Profile to confirm. Codes expire in 5 minutes.`);
    if (isSeeded(partner.userId)) {
      // Prototype: a seeded partner reads the code off the other phone and enters it
      setTimeout(() => {
        const otp = one('SELECT code, expires_ms FROM swap_otps WHERE swap_id = ? AND user_id = ?', s.id, userId);
        if (otp && otp.expires_ms > Date.now()) confirmMove(s.id, partner.userId);
      }, 8000);
    }
    res.json({ success: true, otpIssued: true, match: matchSummary(one('SELECT * FROM swaps WHERE id = ?', s.id), userId) });
  });

  function confirmMove(swapId, confirmedBy) {
    const s = one('SELECT * FROM swaps WHERE id = ?', swapId);
    run("UPDATE swaps SET relationship = 'moving', stage = 4 WHERE id = ?", swapId);
    run('DELETE FROM swap_otps WHERE swap_id = ?', swapId);
    setListingsStatus(s, 'moving');
    addMessage(swapId, 'system', `${one('SELECT name FROM users WHERE id = ?', confirmedBy)?.name || 'Your partner'} entered the code. The move is confirmed and both listings are now hidden from Explore.`);
    db.logEvent('db_mutation', 'SwapsTable', { action: 'MOVE_CONFIRMED', swapId });
  }

  app.post('/api/matches/:id/confirm', (req, res) => {
    const { userId, code } = req.body;
    const s = matchForUser(req.params.id, userId);
    if (!s) return res.status(404).json({ success: false, error: 'Match not found' });
    const partner = partnerOf(s, userId);
    const otp = one('SELECT code, expires_ms FROM swap_otps WHERE swap_id = ? AND user_id = ?', s.id, partner.userId);
    if (!otp) return res.status(400).json({ success: false, error: 'There is no active code from your partner. Ask them to choose "In the process of moving" first.' });
    if (otp.expires_ms < Date.now()) return res.status(400).json({ success: false, error: 'That code has expired. Ask your partner for a new one.' });
    if (String(code).trim() !== otp.code) return res.status(400).json({ success: false, error: 'That code is not right. Check it with your partner.' });
    confirmMove(s.id, userId);
    res.json({ success: true, match: matchSummary(one('SELECT * FROM swaps WHERE id = ?', s.id), userId) });
  });

  app.get('/api/users/:id/otps', (req, res) => {
    const rows = all('SELECT o.swap_id, o.code, o.expires_ms FROM swap_otps o WHERE o.user_id = ? AND o.expires_ms > ?', req.params.id, Date.now());
    res.json({
      success: true,
      otps: rows.map(r => {
        const s = one('SELECT * FROM swaps WHERE id = ?', r.swap_id);
        const partner = s ? partnerOf(s, req.params.id) : {};
        return { swapId: r.swap_id, code: r.code, expiresMs: r.expires_ms, partnerName: one('SELECT name FROM users WHERE id = ?', partner.userId)?.name };
      })
    });
  });

  // ---------- Gemini language understanding ----------

  const WANTS_SCHEMA = {
    type: Type.OBJECT,
    properties: {
      placeQuery: { type: Type.STRING, description: 'The area, locality or landmark the person wants to live near, written so a map search can find it, e.g. "Koregaon Park, Pune". Empty if none mentioned.' },
      placeIsVague: { type: Type.BOOLEAN, description: 'True if the place is unclear, misspelled beyond recognition, or not a real place in India' },
      clarifyQuestion: { type: Type.STRING, description: 'If placeIsVague, one short question asking where exactly they mean' },
      targetCity: { type: Type.STRING },
      bhk: { type: Type.STRING, description: 'Like "2 BHK"' },
      maxRent: { type: Type.INTEGER, description: 'Monthly rent budget in rupees' },
      moveInDate: { type: Type.STRING, description: 'ISO date YYYY-MM-DD if a move-in date or month is given' },
      petFriendly: { type: Type.BOOLEAN },
      foodPreference: { type: Type.STRING, description: '"Pure Veg" or "Non-Veg OK" only if mentioned' },
      parkingNeeded: { type: Type.BOOLEAN },
      furnishing: { type: Type.STRING, description: '"Fully Furnished", "Semi Furnished" or "Unfurnished" only if mentioned' },
      noiseLevel: { type: Type.STRING, description: '"Quiet / WFH" if they want a quiet place' },
      willingToSwapFurniture: { type: Type.BOOLEAN },
      saidNoMore: { type: Type.BOOLEAN, description: 'True if the person says they have nothing else to add' },
      standardRequirements: {
        type: Type.ARRAY,
        description: 'Other concrete requirements as short category/value pairs, e.g. Parking: EV Charger, Power: Full DG backup',
        items: { type: Type.OBJECT, properties: { category: { type: Type.STRING }, value: { type: Type.STRING } }, required: ['category', 'value'] }
      }
    }
  };

  // Structured requirements from free text (onboarding chat and Swap DNA)
  app.post('/api/ai/extract-wants', async (req, res) => {
    const { text = '', pending = '', today = new Date().toISOString().slice(0, 10) } = req.body;
    if (!String(text).trim()) return res.status(400).json({ success: false, error: 'Text required' });
    try {
      const out = await generateJson(
        `You extract rental-home requirements for a house-swap app in India. Today is ${today}.
The assistant just asked about: ${pending || 'anything'}. Interpret short answers in that context (e.g. "45" for a budget means Rs 45,000; "2" for bedrooms means 2 BHK; "next month" is a move-in date).
Only fill fields the person actually states. Do not guess a city from a vague or unknown place name.
Person said: "${text}"`, WANTS_SCHEMA);
      // Drop empty defaults (0, false, "", []) the model may emit for things the person never said,
      // so they cannot overwrite answers given earlier in the conversation
      for (const k of Object.keys(out)) {
        const v = out[k];
        if (v === null || v === '' || v === 0 || v === false || (Array.isArray(v) && v.length === 0)) delete out[k];
      }
      db.logEvent('nlp_standardize', 'GeminiExtractor', { pending, fields: Object.keys(out) });
      res.json({ success: true, source: 'gemini', extracted: out });
    } catch (e) {
      // Keep the demo working if the AI is unreachable: fall back to the rule-based extractor
      const fallback = extractHousingPreferences(text);
      res.json({ success: true, source: 'rules', extracted: fallback, aiError: e.message });
    }
  });

  // ---------- Dedicated swap assistant ----------

  app.post('/api/ai/assistant', async (req, res) => {
    const { userId, messages = [] } = req.body;
    const me = userProfile(userId);
    if (!me) return res.status(404).json({ success: false, error: 'Sign up first to use the assistant' });
    const props = db.getAllProperties().filter(p => p.user_id !== userId && (p.status || 'active') === 'active');
    const engine = new BilateralMatchEngine({});
    const ranked = engine.getRankedCandidates({ userHas: me.userHas, userWants: me.userWants }, props.map(candidateFromRow)).slice(0, 6);
    const candidates = ranked.map((c, i) => {
      const r = c.matchResult;
      const met = r.requirements.filter(x => x.met).map(x => x.label).join('; ');
      const missed = r.requirements.filter(x => !x.met).map(x => x.label).join('; ');
      return `${i + 1}. ${c.tenant.name}: ${c.userHas.title}, ${c.userHas.locality}, ${c.userHas.city}, Rs ${c.userHas.rent}/month, ${c.userHas.bhk}. Fit score ${r.bilateralScore}/100 (internal). Meets: ${met || 'none'}. Misses: ${missed || 'none'}.`;
    }).join('\n');
    const matches = all('SELECT * FROM swaps WHERE user_a_id = ? OR user_b_id = ?', userId, userId).map(s => matchSummary(s, userId))
      .map(m => `${m.partner.name} (${m.relationship}${m.intent ? `; ${m.intent}` : ''})`).join('\n');
    const convo = messages.slice(-16).map(m => `${m.role === 'user' ? me.name : 'Assistant'}: ${m.text}`).join('\n');
    const prompt = `You are the Home-Swap-Home assistant. You help ${me.name} decide which rental home swap to pursue and what to do next.
Be brief and practical, plain text, no emojis, no percentages (say "strong fit" or "weak fit" instead). Refer to people by name and never guess anyone's gender: use their name or they/them. Recommend specific people from the list by name and say why. Remind them to keep personal details private until a draft agreement exists.

Their home: ${me.userHas ? `${me.userHas.title}, ${me.userHas.locality}, ${me.userHas.city}, Rs ${me.userHas.rent}/month, ${me.userHas.bhk}` : 'not listed'}
What they want: ${JSON.stringify(me.userWants)}
Plan: ${me.plan}
Best current candidates:
${candidates || 'none'}
Their matches so far:
${matches || 'none yet'}

Conversation:
${convo}
Assistant:`;
    try {
      res.json({ success: true, text: await generateText(prompt) });
    } catch (e) {
      aiErrorResponse(res, e);
    }
  });
}
