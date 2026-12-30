// My Profile: who I am and verification, my home and photos, how my card is laid out,
// what I am looking for, and NoBroker services (formerly the Services tab).

import { SwapDnaPanel } from './swapDnaPanel.js';
import { CardDeck, swapRoleLabel } from './cardDeck.js';
import { photoLimits, CARD_SECTIONS, normalizeSectionOrder, formatDate } from '../engine/listingRules.js';
import { getApiBase } from '../config/apiBase.js';
import { planName } from './subscriptionSheet.js';
import { ShareListingSheet } from './shareListing.js';
import { shrinkImage, friendlyError } from '../engine/imageTools.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const SERVICES = [
  { id: 'noc', title: 'Landlord NOC draft', text: 'A tri-party NOC your landlord can e-sign, so the lease moves to your swap partner with no vacant days.', action: 'Open in NoBroker app' },
  { id: 'movers', title: 'Packers & movers', text: 'Verified movers for the items you are not swapping, with a swapper discount.', action: 'Open in NoBroker app' },
  { id: 'escrow', title: 'Rent & deposit escrow', text: 'Hold both deposits safely until keys change hands on move-in day.', action: 'Open in NoBroker app' },
];

/**
 * Opens the NoBroker app when installed (Android bridge), otherwise nobroker.in
 */
export function openNoBrokerApp(section = '') {
  if (window.NoBrokerNative && typeof window.NoBrokerNative.openNoBrokerApp === 'function') {
    window.NoBrokerNative.openNoBrokerApp(section);
    return;
  }
  window.open('https://www.nobroker.in/', '_blank', 'noopener');
}

export class MyProfileView {
  constructor(database, { onPreferencesUpdated = () => {}, onVerify = () => {}, onSubscribe = () => {} } = {}) {
    this.db = database;
    this.onPreferencesUpdated = onPreferencesUpdated;
    this.onVerify = onVerify;
    this.onSubscribe = onSubscribe;
    this.error = '';
    this.otps = [];
  }

  renderTo(containerEl) {
    this.container = containerEl;
    this.render();
    this.loadOtps();
  }

  // Swap confirmation codes: shown here, exchanged with the partner, valid for 5 minutes
  async loadOtps() {
    clearInterval(this.otpTimer);
    clearInterval(this.otpPoll);
    const userId = this.db.currentUser.id;
    const tick = async () => {
      if (!this.container || !this.container.querySelector('.profile-page')) {
        clearInterval(this.otpTimer);
        clearInterval(this.otpPoll);
        return;
      }
      try {
        const res = await fetch(`${getApiBase()}/api/users/${encodeURIComponent(userId)}/otps`);
        const data = await res.json();
        this.otps = data.otps || [];
      } catch {
        this.otps = [];
      }
      this.renderOtps();
    };
    await tick();
    this.otpTimer = setInterval(() => {
      this.otps = this.otps.filter(o => o.expiresMs > Date.now());
      this.renderOtps();
    }, 1000);
    this.otpPoll = setInterval(tick, 5000);
  }

  renderOtps() {
    const box = this.container && this.container.querySelector('#profile-otps');
    if (!box) return;
    box.hidden = this.otps.length === 0;
    box.innerHTML = this.otps.map(o => {
      const left = Math.max(0, Math.round((o.expiresMs - Date.now()) / 1000));
      return `
        <div class="otp-card">
          <div class="otp-label">Swap confirmation code for ${esc(o.partnerName || 'your partner')}</div>
          <div class="otp-code" aria-label="Code ${o.code.split('').join(' ')}">${o.code}</div>
          <div class="otp-expiry">Share it with ${esc((o.partnerName || 'them').split(' ')[0])} on a call or in person. Expires in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</div>
        </div>`;
    }).join('');
  }

  saveToServer(patch) {
    const id = this.db.currentUser.id;
    if (!id) return;
    fetch(`${getApiBase()}/api/users/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch)
    }).catch(() => {});
  }

  render() {
    const user = this.db.currentUser;
    const has = user.userHas || {};
    const wants = user.userWants || {};
    const photos = has.photos || [];
    const lim = photoLimits(has.bhk);
    const order = normalizeSectionOrder(has.sectionOrder);
    const labelFor = (key) => CARD_SECTIONS.find(s => s.key === key).label;

    const wantRows = [
      ['Moving to', wants.pinLabel ? `${wants.pinLabel}${wants.targetCity ? `, ${wants.targetCity}` : ''}` : wants.targetCity],
      ['Search area', wants.pin ? `Within ${wants.radiusKm} km of your pin` : ''],
      ['Budget', wants.maxRent ? `Up to ${inr(wants.maxRent)}/month` : ''],
      ['Configuration', wants.bhk],
      ['Move-in', wants.moveInDate ? formatDate(wants.moveInDate) : ''],
      ['Also wants', [wants.petFriendly && 'Pets allowed', wants.parkingNeeded && 'Car parking', wants.foodPreference, wants.furnishing, wants.noiseLevel && 'Quiet for WFH'].filter(Boolean).join(', ')]
    ].filter(([, v]) => v);

    this.container.innerHTML = `
      <div class="profile-page">
        <section class="profile-hero">
          ${user.avatar ? `<img src="${esc(user.avatar)}" alt="" class="profile-avatar" />` : `<div class="profile-avatar initials">${esc((user.name || '?').slice(0, 1))}</div>`}
          <div class="profile-hero-text">
            <div class="profile-name">${esc(user.name)}</div>
            <div class="swap-role-badge ${user.swapRole === 'owner' ? 'owner' : ''}">${swapRoleLabel(user.swapRole)}</div>
            <div class="profile-contact">${[user.phone, user.email].filter(Boolean).map(esc).join(' · ')}</div>
          </div>
        </section>

        <section class="profile-verify ${user.verified ? 'is-verified' : ''}">
          <div>
            <div class="profile-verify-title">${user.verified ? 'NoBroker verified' : 'Not verified yet'}</div>
            <div class="profile-verify-text">${user.verified
              ? `Aadhaar eKYC and ${esc(user.kyc?.documentType || 'property document')} checked.`
              : 'Verify with Aadhaar eKYC and a property document to get the green badge on your card.'}</div>
          </div>
          ${user.verified ? '' : '<button class="primary-pill-btn small" id="profile-verify-btn">Verify now</button>'}
        </section>

        <div id="profile-otps" hidden></div>

        <section class="profile-plan">
          <div>
            <div class="profile-plan-label">Your plan</div>
            <div class="profile-plan-name">${planName(user.plan)}</div>
          </div>
          <button class="primary-pill-btn small" id="profile-subscribe-btn">${user.plan && user.plan !== 'free' ? 'Manage plan' : 'Upgrade'}</button>
        </section>

        ${user.listingStatus && user.listingStatus !== 'active' ? `<div class="status-note">Your listing is hidden from Explore because you are ${user.listingStatus === 'swapped' ? 'swapped' : 'moving'}. Your account and chats stay.</div>` : ''}

        ${user.listingStatus === 'active' || !user.listingStatus ? `
        <section class="profile-share">
          <div>
            <div class="profile-share-title">Find your swap faster</div>
            <div class="profile-share-text">Share your listing on WhatsApp or social media. People who want it join NoBroker Swap and verify with NB Trust to swap.</div>
          </div>
          <button class="primary-pill-btn small" id="profile-share-btn">Share listing</button>
        </section>` : ''}

        <section class="profile-block">
          <div class="profile-block-head">
            <h3>My home</h3>
            <button class="text-btn" id="profile-preview-btn">Preview my card</button>
          </div>
          <div class="profile-photo-strip">
            ${photos.map((p, i) => `
              <div class="profile-photo">
                <img src="${esc(p.url)}" alt="Home photo ${i + 1}" />
                ${photos.length > lim.min ? `<button class="photo-remove" data-remove-photo="${i}" aria-label="Remove photo ${i + 1}">&times;</button>` : ''}
              </div>`).join('')}
            ${photos.length < lim.max ? `
              <label class="profile-photo add">
                <span>+ Add</span>
                <input type="file" id="profile-photo-input" accept="image/*" multiple hidden />
              </label>` : ''}
          </div>
          <div class="form-hint">${photos.length} of ${lim.max} photos · at least ${lim.min} needed</div>
          <div class="profile-home-title">${esc(has.title)}</div>
          <div class="profile-home-sub">${esc(has.locality)}, ${esc(has.city)} · ${esc(has.bhk)} · ${esc(has.furnishing || '')} · ${inr(has.rent)}/month</div>
          ${has.description ? `<p class="card-paragraph">${esc(has.description)}</p>` : ''}
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Card layout</h3></div>
          <div class="form-hint">Photos always stay at the top. Choose the order of everything below them.</div>
          <ol class="section-order-list">
            ${order.map((key, i) => `
              <li class="section-order-row">
                <span class="section-order-num">${i + 1}</span>
                <span class="section-order-label">${labelFor(key)}</span>
                <button class="order-btn" data-move="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''} aria-label="Move ${labelFor(key)} up">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button class="order-btn" data-move="${i}" data-dir="1" ${i === order.length - 1 ? 'disabled' : ''} aria-label="Move ${labelFor(key)} down">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </li>`).join('')}
          </ol>
        </section>

        <section class="profile-block">
          <div class="profile-block-head">
            <h3>What I'm looking for</h3>
            <button class="text-btn" id="profile-edit-wants">Edit</button>
          </div>
          <dl class="profile-wants">
            ${wantRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}
          </dl>
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Services</h3></div>
          <div class="service-list">
            ${SERVICES.map(s => `
              <div class="service-row">
                <div class="service-text">
                  <div class="service-title">${s.title}</div>
                  <div class="service-desc">${s.text}</div>
                </div>
                <button class="secondary-pill-btn small" data-service="${s.id}">${s.action}</button>
              </div>`).join('')}
          </div>
        </section>

        <div class="onb-error" role="alert" ${this.error ? '' : 'hidden'}>${esc(this.error)}</div>
      </div>
    `;
    this.bind();
  }

  bind() {
    const $ = (s) => this.container.querySelector(s);
    const has = this.db.currentUser.userHas;

    const verify = $('#profile-verify-btn');
    if (verify) verify.addEventListener('click', () => this.onVerify());

    $('#profile-preview-btn').addEventListener('click', () => this.previewCard());
    $('#profile-subscribe-btn').addEventListener('click', () => this.onSubscribe());
    const shareBtn = $('#profile-share-btn');
    if (shareBtn) shareBtn.addEventListener('click', () => new ShareListingSheet(this.db).show());
    $('#profile-edit-wants').addEventListener('click', () => {
      new SwapDnaPanel(this.db, (wants) => {
        this.onPreferencesUpdated(wants);
        this.render();
      }).show();
    });

    this.container.querySelectorAll('[data-move]').forEach(btn => btn.addEventListener('click', () => {
      const order = normalizeSectionOrder(has.sectionOrder);
      const i = Number(btn.dataset.move);
      const j = i + Number(btn.dataset.dir);
      [order[i], order[j]] = [order[j], order[i]];
      has.sectionOrder = order;
      this.saveToServer({ sectionOrder: order });
      this.render();
    }));

    const photoInput = $('#profile-photo-input');
    if (photoInput) photoInput.addEventListener('change', () => {
      const lim = photoLimits(has.bhk);
      const files = [...photoInput.files].filter(f => f.type.startsWith('image/'));
      const room = lim.max - has.photos.length;
      this.error = files.length > room ? `Only ${lim.max} photos are allowed for a ${has.bhk}.` : '';
      Promise.all(files.slice(0, room).map(async original => {
        const f = await shrinkImage(original);
        const res = await fetch(`${getApiBase()}/api/uploads`, { method: 'POST', headers: { 'Content-Type': f.type }, body: f });
        const data = await res.json();
        if (!data.success) throw new Error('upload failed');
        has.photos.push({ url: `${getApiBase()}${data.url}`, path: data.url, source: 'upload' });
      })).catch((e) => { this.error = friendlyError(e, 'Some photos could not be uploaded. Try again.'); }).finally(() => {
        this.saveToServer({ photos: has.photos.map(p => p.path || p.url.replace(getApiBase(), '')) });
        this.render();
      });
    });
    this.container.querySelectorAll('[data-remove-photo]').forEach(btn => btn.addEventListener('click', () => {
      has.photos.splice(Number(btn.dataset.removePhoto), 1);
      this.saveToServer({ photos: has.photos.map(p => p.path || p.url.replace(getApiBase(), '')) });
      this.render();
    }));

    this.container.querySelectorAll('[data-service]').forEach(btn => btn.addEventListener('click', () => openNoBrokerApp(btn.dataset.service)));
  }

  /**
   * Shows my own card exactly as other swappers see it
   */
  previewCard() {
    const user = this.db.currentUser;
    const has = user.userHas;
    const overlay = document.createElement('div');
    overlay.className = 'modal-backdrop card-preview-backdrop';
    overlay.innerHTML = `
      <div class="card-preview-frame">
        <div class="card-preview-head">
          <span>How others see your card</span>
          <button class="chat-close-btn" aria-label="Close preview"></button>
        </div>
        <div class="deck-wrapper card-preview-deck"></div>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('.chat-close-btn').addEventListener('click', close);
    const self = {
      id: 'self-preview',
      userHas: { ...has, photos: (has.photos || []).map(p => p.url), verified: user.verified ? 1 : 0 },
      tenant: { name: user.name, avatar: user.avatar, swapRole: user.swapRole, relocationReason: user.userWants?.targetCity ? `Relocating from ${has.city} to ${user.userWants.targetCity}` : '' },
      matchResult: { requirements: [], theirRequirements: [], whyMatch: 'This is a preview. Swappers see which of their requirements your home meets here.' }
    };
    const deck = new CardDeck(overlay.querySelector('.card-preview-deck'), { renderEmpty: close });
    deck.setCards([self]);
  }
}
