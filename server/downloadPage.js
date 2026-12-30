// Public download page and APK. This page and the shared-listing pages are the only public surface;
// every /api call needs the signed app, so the backend is only usable through the installed app.

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import express from 'express';
import QRCode from 'qrcode';

const APK_PATH = () => process.env.APK_PATH || path.resolve('nobroker-swap.apk');
const BRAND_DIR = () => path.resolve('public', 'brand');
const MANIFEST = () => path.resolve('android', 'AndroidManifest.xml');

let apkInfoCache = { mtime: 0, info: null };
function apkInfo() {
  try {
    const st = fs.statSync(APK_PATH());
    if (apkInfoCache.mtime === st.mtimeMs) return apkInfoCache.info;
    const sha = crypto.createHash('sha256').update(fs.readFileSync(APK_PATH())).digest('hex');
    let version = '';
    try {
      version = (fs.readFileSync(MANIFEST(), 'utf8').match(/android:versionName="([^"]+)"/) || [])[1] || '';
    } catch { /* manifest not present in the container: version is optional */ }
    const info = { size: st.size, sha, version, updated: st.mtime };
    apkInfoCache = { mtime: st.mtimeMs, info };
    return info;
  } catch {
    return null;
  }
}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const baseUrl = (req) => process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`;

export function registerDownloadRoutes(app) {
  // Logo files only (no directory listing, nothing else from the project folder)
  app.use('/brand', (req, res, next) => (/^\/[\w.-]+\.png$/.test(req.path) ? next() : res.status(404).end()), express.static(BRAND_DIR(), { maxAge: '7d', index: false }));

  app.get('/nobroker-swap.apk', (req, res) => {
    const info = apkInfo();
    if (!info) return res.status(404).send('The app file is not available yet.');
    res.set('Cache-Control', 'no-cache');
    res.download(APK_PATH(), 'NoBroker-Swap.apk', { headers: { 'Content-Type': 'application/vnd.android.package-archive' } });
  });

  app.get('/', async (req, res) => {
    const info = apkInfo();
    const url = baseUrl(req);
    const qr = await QRCode.toString(url, { type: 'svg', margin: 1, width: 168, color: { dark: '#0A0A0D', light: '#FFFFFF' } });
    const mb = info ? (info.size / 1048576) : 0;
    const size = mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(info ? info.size / 1024 : 0))} KB`;
    res.set('Cache-Control', 'no-cache');
    res.send(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NoBroker Swap: download for Android</title>
<meta name="description" content="Swap your rented home with someone moving the other way. No brokerage, no double rent, no vacant days. Download the Android app.">
<meta property="og:type" content="website">
<meta property="og:title" content="NoBroker Swap: swap homes when you move cities">
<meta property="og:description" content="Match with someone moving the opposite way and swap rented homes. No brokerage, no double rent. Download the Android app.">
<meta property="og:image" content="${esc(url)}/brand/logo-512.png">
<meta name="theme-color" content="#0A0A0D">
<link rel="icon" type="image/png" href="/brand/favicon.png">
<link rel="apple-touch-icon" href="/brand/logo-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet">
<style>
  :root {
    --red: #FD3752;
    --red-press: #E11D48;
    --ink: #0A0A0D;
    --panel: #15151A;
    --line: #2A2A31;
    --text: #FFFFFF;
    --soft: #C9CDD4;
    --dim: #9AA1AD;
  }
  * { box-sizing: border-box; margin: 0; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    font-family: 'Source Sans 3', system-ui, sans-serif;
    color: var(--text);
    background-color: var(--ink);
    background-image:
      radial-gradient(900px 520px at 88% -6%, rgba(253, 55, 82, 0.30), transparent 62%),
      radial-gradient(700px 480px at 4% 108%, rgba(253, 55, 82, 0.14), transparent 60%);
    background-repeat: no-repeat;
    min-height: 100vh;
    min-height: 100dvh;
    line-height: 1.5;
  }
  .wrap { max-width: 980px; margin: 0 auto; padding: 28px 20px 56px; }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand img { width: 44px; height: 44px; border-radius: 12px; display: block; }
  .brand span { font-family: Poppins, sans-serif; font-weight: 700; font-size: 20px; letter-spacing: -0.2px; }
  .hero { display: grid; gap: 40px; padding-top: 48px; }
  h1 {
    font-family: Poppins, sans-serif; font-weight: 800; letter-spacing: -1px;
    font-size: clamp(38px, 8.5vw, 68px); line-height: 1.02; text-wrap: balance; max-width: 13ch;
  }
  .lead { color: var(--soft); font-size: clamp(17px, 2.4vw, 20px); max-width: 46ch; margin-top: 18px; text-wrap: pretty; }
  .cta { margin-top: 30px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    min-height: 56px; padding: 0 30px; border-radius: 16px; border: none; cursor: pointer;
    background: var(--red-press); color: #fff; text-decoration: none;
    font-family: Poppins, sans-serif; font-weight: 700; font-size: 18px;
    box-shadow: 0 18px 44px rgba(253, 55, 82, 0.28);
    transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), background 0.18s ease;
  }
  .btn:hover { background: #F02B4E; transform: translateY(-1px); }
  .btn:active { transform: translateY(0); }
  .btn:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  .btn svg { flex-shrink: 0; }
  .meta { color: var(--dim); font-size: 14px; }
  .steps { display: grid; gap: 14px; margin-top: 8px; }
  .step { display: grid; grid-template-columns: 34px 1fr; gap: 14px; align-items: start; background: var(--panel); border: 1px solid var(--line); border-radius: 16px; padding: 16px; }
  .num { width: 34px; height: 34px; border-radius: 50%; background: var(--red-press); display: grid; place-items: center; font-family: Poppins, sans-serif; font-weight: 700; font-size: 15px; }
  .step strong { font-family: Poppins, sans-serif; font-weight: 600; font-size: 16px; display: block; }
  .step p { color: var(--soft); font-size: 15px; margin-top: 2px; }
  .side { display: grid; gap: 18px; align-content: start; }
  h2 { font-family: Poppins, sans-serif; font-weight: 700; font-size: 20px; }
  .qr { background: #fff; border-radius: 20px; padding: 14px; width: max-content; box-shadow: 0 24px 60px rgba(253, 55, 82, 0.18); }
  .qr svg { display: block; width: 168px; height: 168px; }
  .qr-block { margin-top: 36px; display: flex; gap: 18px; align-items: center; }
  .qr-note { color: var(--soft); font-size: 15px; max-width: 30ch; }
  .fine { color: var(--dim); font-size: 13px; margin-top: 44px; line-height: 1.6; }
  .fine code { font-family: ui-monospace, Menlo, monospace; font-size: 12px; word-break: break-all; color: var(--soft); }
  @media (min-width: 860px) {
    .hero { grid-template-columns: 1.25fr 1fr; gap: 64px; align-items: start; padding-top: 72px; }
  }
  @media (max-width: 859px) { .qr-block { display: none; } }
</style>
</head>
<body>
<main class="wrap">
  <div class="brand"><img src="/brand/logo-96.png" alt="NoBroker Swap logo"><span>NoBroker Swap</span></div>

  <section class="hero">
    <div>
      <h1>Swap homes when you move cities.</h1>
      <p class="lead">Match with someone moving the opposite way, agree the terms in chat with AI help, and swap. No brokerage, no double rent, no vacant days for landlords.</p>
      <div class="cta">
        ${info ? `
        <a class="btn" href="/nobroker-swap.apk" download>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>
          Download for Android
        </a>
        <span class="meta">${info.version ? `Version ${esc(info.version)} · ` : ''}${size} · Android 5.0 or newer</span>` : `<span class="meta">The app file is not available yet. Check back in a moment.</span>`}
      </div>
      <div class="qr-block">
        <div class="qr" role="img" aria-label="QR code for this page">${qr}</div>
        <p class="qr-note">On a computer? Scan this with your phone to download.</p>
      </div>
    </div>

    <div class="side">
      <h2>Install in three steps</h2>
      <div class="steps">
        <div class="step"><span class="num">1</span><div><strong>Open the downloaded file</strong><p>Tap NoBroker-Swap.apk in your notifications or Downloads.</p></div></div>
        <div class="step"><span class="num">2</span><div><strong>Allow the install</strong><p>Android asks once to allow installs from your browser. Turn it on, then go back.</p></div></div>
        <div class="step"><span class="num">3</span><div><strong>Open the app and sign up</strong><p>Add your home, say where you are moving, and see your matches.</p></div></div>
      </div>
    </div>
  </section>

  <p class="fine">
    A working prototype built for the NoBroker AI'Thon, for Android only. You may see a warning because the app is not from the Play Store.
    ${info ? `<br>Check your download: SHA-256 <code>${esc(info.sha)}</code>` : ''}
  </p>
</main>
</body>
</html>`);
  });
}
