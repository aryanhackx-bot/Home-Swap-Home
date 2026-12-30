// Shareable swap listings: a public page per listing (with Open Graph tags for WhatsApp and social
// previews) whose only action is "Join to swap". Nobody can swap from the page itself: they must
// onboard onto Home-Swap-Home and verify with HSH Trust. Views and joins are counted per link.

import crypto from 'crypto';
import { signUploadPath } from './security.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

export function registerShareRoutes(app, db) {
  const sql = db.db;
  sql.exec(`
    CREATE TABLE IF NOT EXISTS share_links (
      code TEXT PRIMARY KEY,
      property_id TEXT NOT NULL UNIQUE,
      user_id TEXT NOT NULL,
      created_ms INTEGER NOT NULL,
      views INTEGER DEFAULT 0,
      joins INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS share_joins (
      code TEXT NOT NULL,
      user_id TEXT NOT NULL,
      created_ms INTEGER NOT NULL,
      PRIMARY KEY (code, user_id)
    );
  `);
  const one = (q, ...a) => sql.prepare(q).get(...a);
  const run = (q, ...a) => sql.prepare(q).run(...a);

  // Public links point at the backend host the request came in on, unless PUBLIC_BASE_URL is set
  // (set it to the Wi-Fi or public address once the app is deployed beyond this laptop)
  const baseUrl = (req) => process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`;

  function listingFor(code) {
    const link = one('SELECT * FROM share_links WHERE code = ?', code);
    if (!link) return null;
    const p = db.getAllProperties().find(x => x.id === link.property_id);
    if (!p) return null;
    const wants = p.ownerWants || {};
    return {
      code,
      propertyId: p.id,
      ownerId: p.user_id,
      ownerFirstName: (p.owner_name || 'A swapper').split(' ')[0],
      title: p.title,
      city: p.city,
      locality: p.locality,
      rent: p.rent,
      bhk: p.bhk,
      furnishing: p.furnishing,
      description: p.description || '',
      photos: (p.photos || []).slice(0, 4),
      verified: !!p.verified,
      active: (p.status || 'active') === 'active',
      movingTo: wants.pinLabel ? `${wants.pinLabel}${wants.targetCity ? `, ${wants.targetCity}` : ''}` : (wants.targetCity || ''),
      moveInDate: wants.moveInDate || p.available_from || '',
      views: link.views,
      joins: link.joins
    };
  }

  // Create (or reuse) the share link for a user's listing
  app.post('/api/share', (req, res) => {
    const { userId } = req.body;
    const prop = one("SELECT id FROM properties WHERE user_id = ? ORDER BY created_at DESC LIMIT 1", userId);
    if (!prop) return res.status(404).json({ success: false, error: 'List your home first to share it.' });
    let link = one('SELECT * FROM share_links WHERE property_id = ?', prop.id);
    if (!link) {
      const code = crypto.randomBytes(5).toString('base64url');
      run('INSERT INTO share_links (code, property_id, user_id, created_ms) VALUES (?, ?, ?, ?)', code, prop.id, userId, Date.now());
      link = one('SELECT * FROM share_links WHERE code = ?', code);
      db.logEvent('ui_interaction', 'ShareListing', { action: 'SHARE_LINK_CREATED', userId, propertyId: prop.id });
    }
    const listing = listingFor(link.code);
    const url = `${baseUrl(req)}/s/${link.code}`;
    const text = `I'm moving${listing.movingTo ? ` to ${listing.movingTo}` : ''} and swapping my ${listing.bhk} in ${listing.locality}, ${listing.city} (${inr(listing.rent)}/month). Moving to ${listing.city}? Swap homes with me on Home-Swap-Home: no brokerage, no double rent, verified by HSH Trust.`;
    res.json({ success: true, code: link.code, url, text, views: link.views, joins: link.joins });
  });

  // Listing summary for the app (to pin the shared home as the first card)
  app.get('/api/share/:code', (req, res) => {
    const listing = listingFor(req.params.code);
    if (!listing) return res.status(404).json({ success: false, error: 'This swap link is no longer available.' });
    res.json({ success: true, listing });
  });

  // Count a sign-up that came through a share link (once per user)
  app.post('/api/share/:code/join', (req, res) => {
    const { userId } = req.body;
    const listing = listingFor(req.params.code);
    if (!listing || !userId || userId === listing.ownerId) return res.json({ success: true, counted: false });
    const r = run('INSERT OR IGNORE INTO share_joins (code, user_id, created_ms) VALUES (?, ?, ?)', req.params.code, userId, Date.now());
    if (r.changes) {
      run('UPDATE share_links SET joins = joins + 1 WHERE code = ?', req.params.code);
      db.logEvent('ui_interaction', 'ShareListing', { action: 'JOINED_VIA_SHARE', code: req.params.code, userId });
    }
    res.json({ success: true, counted: !!r.changes });
  });

  // Public swap page
  app.get('/s/:code', (req, res) => {
    const code = req.params.code;
    // Codes are 7 URL-safe characters; anything else never reaches the database
    const listing = /^[\w-]{4,20}$/.test(code) ? listingFor(code) : null;
    if (listing) run('UPDATE share_links SET views = views + 1 WHERE code = ?', code);
    const base = baseUrl(req);
    // Uploaded photos are only reachable through signed, expiring URLs
    const abs = (u) => (u && u.startsWith('/uploads/') ? `${base}${signUploadPath(u)}` : u);
    const joinApp = `homeswaphome://swap/${encodeURIComponent(code)}`;

    if (!listing) {
      return res.status(404).send(page({ title: 'Swap link not found · Home-Swap-Home', body: `
        <main class="wrap"><h1>This swap link is no longer available</h1>
        <p class="lead">The home may already be swapped. You can still find your own swap on Home-Swap-Home.</p>
        <a class="btn primary" href="/home-swap-home.apk">Download Home-Swap-Home</a></main>` }));
    }

    const ogTitle = `Swap homes: ${listing.bhk} in ${listing.locality}, ${listing.city} · ${inr(listing.rent)}/month`;
    const ogDesc = `${listing.ownerFirstName} is moving${listing.movingTo ? ` to ${listing.movingTo}` : ''}. Moving to ${listing.city}? Swap homes on Home-Swap-Home: no brokerage, no double rent. Join and verify with HSH Trust to swap.`;
    res.send(page({
      title: `${ogTitle} · Home-Swap-Home`,
      head: `
        <meta name="description" content="${esc(ogDesc)}">
        <meta property="og:type" content="website">
        <meta property="og:site_name" content="Home-Swap-Home">
        <meta property="og:title" content="${esc(ogTitle)}">
        <meta property="og:description" content="${esc(ogDesc)}">
        ${listing.photos[0] ? `<meta property="og:image" content="${esc(abs(listing.photos[0]))}">` : ''}
        <meta property="og:url" content="${esc(`${base}/s/${code}`)}">
        <meta name="twitter:card" content="summary_large_image">`,
      body: `
        <main class="wrap">
          <div class="brand">Home-Swap-<span>Home</span></div>
          ${listing.photos.length ? `<div class="photos">${listing.photos.map(u => `<img src="${esc(abs(u))}" alt="Photo of the home" loading="lazy">`).join('')}</div>` : ''}
          <h1>${esc(listing.title)}</h1>
          <p class="where">${esc(listing.locality)}, ${esc(listing.city)} · ${esc(listing.bhk)}${listing.furnishing ? ` · ${esc(listing.furnishing)}` : ''}</p>
          <p class="rent">${inr(listing.rent)}<small>/month</small></p>
          <div class="swapline">
            <strong>${esc(listing.ownerFirstName)} is moving${listing.movingTo ? ` to ${esc(listing.movingTo)}` : ''}.</strong>
            If you are moving to ${esc(listing.city)}, you can swap homes: you move into this one, ${esc(listing.ownerFirstName)} moves into yours. No brokerage, no double rent, and the landlords change tenants on the same day.
          </div>
          ${listing.description ? `<p class="desc">${esc(listing.description)}</p>` : ''}
          ${listing.active ? `
          <section class="join">
            <h2>Swap with HSH Trust</h2>
            <p>To keep every swap safe, you can only request this swap from inside Home-Swap-Home. Join, list your home and verify with HSH Trust (Aadhaar eKYC and a utility bill). Contact details are never shared here.</p>
            <a class="btn primary" href="${esc(joinApp)}">Open in the Home-Swap-Home app</a>
            <a class="btn" href="/home-swap-home.apk">Download the app (Android)</a>
          </section>` : `
          <section class="join"><h2>This home is already being swapped</h2><p>Find your own swap on Home-Swap-Home.</p>
            <a class="btn primary" href="/home-swap-home.apk">Download Home-Swap-Home</a></section>`}
          <p class="fine">${listing.verified ? 'This listing is Home-Swap-Home verified.' : 'This listing has not completed Home-Swap-Home verification yet.'}</p>
        </main>`
    }));
  });
}

function page({ title, head = '', body }) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>${head}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet">
<style>
  :root { --red: #FD3752; --ink: #0A0A0D; --text: #1B1D22; --muted: #5B6472; }
  * { box-sizing: border-box; margin: 0; }
  body { font-family: 'Source Sans 3', system-ui, sans-serif; color: var(--text); background: #fff;
    background-image: radial-gradient(900px 500px at 100% 0, rgba(253,55,82,.12), transparent 60%); min-height: 100vh; }
  .wrap { max-width: 560px; margin: 0 auto; padding: 24px 16px 48px; display: flex; flex-direction: column; gap: 14px; }
  .brand { font-family: Poppins, sans-serif; font-weight: 800; font-size: 18px; color: var(--ink); }
  .brand span { color: var(--red); }
  .photos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; border-radius: 18px; overflow: hidden; }
  .photos img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
  .photos img:first-child { grid-column: span 2; aspect-ratio: 16 / 10; }
  h1 { font-family: Poppins, sans-serif; font-size: 24px; line-height: 1.2; color: var(--ink); text-wrap: balance; }
  h2 { font-family: Poppins, sans-serif; font-size: 18px; color: #fff; }
  .where { color: var(--muted); font-size: 16px; }
  .rent { font-family: Poppins, sans-serif; font-weight: 800; font-size: 28px; color: var(--ink); }
  .rent small { font-size: 15px; font-weight: 600; color: var(--muted); }
  .swapline { font-size: 16px; line-height: 1.5; background: #FFF4F6; border-radius: 14px; padding: 14px 16px; }
  .desc { font-size: 16px; line-height: 1.55; color: #334155; }
  .join { background: var(--ink); color: #E5E7EB; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 12px;
    box-shadow: 0 20px 50px rgba(253,55,82,.18); }
  .join p { font-size: 15px; line-height: 1.5; color: #C9CDD4; }
  .btn { display: block; text-align: center; text-decoration: none; font-family: Poppins, sans-serif; font-weight: 700; font-size: 15px;
    padding: 14px 16px; border-radius: 14px; border: 1px solid #3A3A42; color: #fff; }
  .btn.primary { background: var(--red); border-color: var(--red); }
  .btn:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
  .lead { color: var(--muted); font-size: 16px; line-height: 1.5; }
  .fine { font-size: 13px; color: var(--muted); }
</style></head>
<body>${body}</body></html>`;
}
