// Share my swap listing: creates the public link, hands it to the phone's share sheet
// (Android bridge or Web Share API), and shows how many people viewed and joined through it.

import { getApiBase } from '../config/apiBase.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function createShareLink(userId) {
  const res = await fetch(`${getApiBase()}/api/share`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId })
  });
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.error || 'Could not create a share link');
  return data;
}

async function shareNative(text, url) {
  if (window.HomeSwapHomeNative && typeof window.HomeSwapHomeNative.shareText === 'function') {
    window.HomeSwapHomeNative.shareText(`${text}\n${url}`);
    return 'shared';
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Swap homes with me', text, url });
      return 'shared';
    } catch (e) {
      if (e && e.name === 'AbortError') return 'cancelled';
    }
  }
  return 'unsupported';
}

export class ShareListingSheet {
  constructor(db) {
    this.db = db;
    this.el = document.createElement('div');
    this.el.className = 'modal-backdrop';
    this.el.id = 'share-sheet';
  }

  async show() {
    document.body.appendChild(this.el);
    this.el.innerHTML = '<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="form-hint">Creating your link...</div></div></div>';
    try {
      this.link = await createShareLink(this.db.currentUser.id);
      this.render();
    } catch (e) {
      this.el.innerHTML = `<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="onb-error">${esc(e.message)}</div><button class="secondary-pill-btn" id="share-close-err">Close</button></div></div>`;
      this.el.querySelector('#share-close-err').addEventListener('click', () => this.hide());
    }
  }

  hide() {
    this.el.remove();
  }

  render() {
    const l = this.link;
    this.el.innerHTML = `
      <div class="swap-dna-sheet share-sheet" role="dialog" aria-labelledby="share-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="share-title">Share your swap listing</div>
          <button class="chat-close-btn" id="share-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          <p class="kyc-lead">Post it on WhatsApp, Instagram or LinkedIn. Anyone who wants your home must join Home-Swap-Home and verify with HSH Trust before they can swap. Your contact details are never shown.</p>
          <div class="share-preview">${esc(l.text)}</div>
          <div class="share-link-row">
            <input class="form-input" id="share-url" value="${esc(l.url)}" readonly aria-label="Your share link" />
            <button class="secondary-pill-btn small" id="share-copy">Copy</button>
          </div>
          <div class="share-stats">
            <div><strong>${l.views}</strong><span>views</span></div>
            <div><strong>${l.joins}</strong><span>joined to swap</span></div>
          </div>
          <div class="form-hint" id="share-status" role="status"></div>
        </div>
        <div class="kyc-footer">
          <button class="primary-pill-btn" id="share-go">Share</button>
        </div>
      </div>`;
    const $ = (s) => this.el.querySelector(s);
    const status = (t) => { $('#share-status').textContent = t; };
    $('#share-close').addEventListener('click', () => this.hide());
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.hide(); });
    $('#share-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`${l.text}\n${l.url}`);
        status('Copied. Paste it anywhere.');
      } catch {
        $('#share-url').select();
        status('Select the link and copy it.');
      }
    });
    $('#share-go').addEventListener('click', async () => {
      const r = await shareNative(l.text, l.url);
      if (r === 'unsupported') {
        try {
          await navigator.clipboard.writeText(`${l.text}\n${l.url}`);
          status('Sharing is not available here, so the message and link were copied.');
        } catch {
          status('Copy the link above and share it.');
        }
      } else if (r === 'shared') {
        status('Shared. We will count everyone who joins through your link.');
      }
    });
  }
}

// ---------- Receiving side: someone opened a shared link ----------

const PENDING_KEY = 'hsh_pending_share';

/**
 * A share code from ?swap=CODE (browser) or the Android app link (homeswaphome://swap/CODE)
 */
export function readIncomingShare() {
  let code = new URLSearchParams(window.location.search).get('swap');
  if (!code && window.HomeSwapHomeNative && typeof window.HomeSwapHomeNative.getPendingShare === 'function') {
    code = window.HomeSwapHomeNative.getPendingShare() || null;
  }
  try {
    if (code) sessionStorage.setItem(PENDING_KEY, code);
    else code = sessionStorage.getItem(PENDING_KEY);
  } catch { /* storage unavailable */ }
  return code;
}

export function clearIncomingShare() {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch { /* ignore */ }
}

export async function fetchSharedListing(code) {
  const res = await fetch(`${getApiBase()}/api/share/${encodeURIComponent(code)}`);
  const data = await res.json();
  return data.success ? data.listing : null;
}

export function recordShareJoin(code, userId) {
  return fetch(`${getApiBase()}/api/share/${encodeURIComponent(code)}/join`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId })
  }).catch(() => {});
}
