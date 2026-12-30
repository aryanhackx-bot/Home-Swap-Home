// Full-screen onboarding wizard:
// 1 Account & role · 2 City · 3 Your home · 4 Photos · 5 Video tour · 6 What you want (chat + map)

import { getApiBase } from '../config/apiBase.js';
import { TIER1_CITIES, OTHER_CITIES } from './cityCatalog.js';
import { photoLimits, MAX_VIDEO_MB, DEFAULT_SECTION_ORDER } from '../engine/listingRules.js';
import { WantsConversation } from '../engine/wantsConversation.js';
import { searchPlaces, reversePlace, currentPosition, extractWants } from '../engine/geoClient.js';
import { COUNTRY_CODES } from './countryCodes.js';
import { shrinkImage, friendlyError, fetchWithRetry } from '../engine/imageTools.js';
import { saveSession, setPendingToken } from '../config/session.js';

const STEPS = ['account', 'city', 'home', 'photos', 'video', 'wants'];

// Demo mode: the email is only collected, not verified. Set to true to require a real, deliverable
// address again (format check plus a domain mail-server lookup on the backend).
const REQUIRE_EMAIL_VERIFICATION = false;

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICON = {
  pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-7.2 8-13a8 8 0 0 0-16 0c0 5.8 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>',
  spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/></svg>',
  plus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  close: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  upload: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  send: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>'
};

export class OnboardingModal {
  constructor(database, onComplete) {
    this.db = database;
    this.onComplete = onComplete;
    this.stepIndex = 0;
    this.error = '';

    const existing = this.db.currentUser || {};
    this.user = {
      id: existing.id || null,
      name: existing.name || '',
      phone: existing.phone || '',
      email: existing.email || '',
      swapRole: existing.swapRole || '',
      countryCode: existing.countryCode || '+91',
      verified: !!existing.verified,
      ssoLinked: false,
      userHas: {
        title: '', city: '', locality: '', lat: null, lng: null, rent: '', bhk: '2 BHK',
        furnishing: 'Semi Furnished', availableFrom: '', description: '', photos: [], video: null,
        vibe: {}, furnitureAvailable: [], amenities: [], sectionOrder: [...DEFAULT_SECTION_ORDER],
        ...(existing.userHas || {})
      },
      userWants: {}
    };

    this.citySearch = '';
    this.videoState = this.user.userHas.video ? 'verified' : 'empty';
    this.chat = [];
    this.conversation = new WantsConversation({ geocode: searchPlaces, extract: extractWants });
    this.emailState = { value: '', status: 'idle', message: '' };
    this.saving = false;
    this.map = null;

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'onboarding-overlay full-screen-auth';
    this.containerEl.id = 'onboarding-modal-root';
  }

  get step() {
    return STEPS[this.stepIndex];
  }

  show() {
    document.body.appendChild(this.containerEl);
    this.render();
  }

  hide() {
    if (this.map) this.map.destroy();
    this.map = null;
    this.containerEl.remove();
  }

  // ---------- Rendering ----------

  render() {
    if (this.map) {
      this.map.destroy();
      this.map = null;
    }
    const progress = STEPS.map((_, i) => `<div class="progress-track-step ${i < this.stepIndex ? 'completed' : i === this.stepIndex ? 'active' : ''}"></div>`).join('');
    const isLast = this.stepIndex === STEPS.length - 1;

    this.containerEl.innerHTML = `
      <div class="onboarding-modal full-screen-modal">
        <div class="onboarding-header">
          <div class="onboarding-top-row">
            <div class="onboarding-brand">
              <img src="./brand/logo-96.png" alt="NoBroker Swap logo" class="brand-logo-img" style="height:26px; width:26px;"/>
              <span class="brand-wordmark">NoBroker</span>
              <span class="swap-badge-pill">SWAP</span>
            </div>
            <div class="onboarding-step-counter">Step ${this.stepIndex + 1} of ${STEPS.length}</div>
          </div>
          <div class="onboarding-progress-bar">${progress}</div>
        </div>

        <div class="onboarding-body" id="onboarding-body-content">
          ${this.stepHtml()}
          <div class="onb-error" role="alert" ${this.error ? '' : 'hidden'}>${esc(this.error)}</div>
        </div>

        <div class="onboarding-footer">
          ${this.stepIndex > 0 ? '<button class="onboarding-back-btn" id="onb-back-btn">Back</button>' : '<div></div>'}
          <button class="onboarding-next-btn" id="onb-next-btn" ${this.canContinue() ? '' : 'disabled'}>
            ${isLast ? 'Finish' : 'Continue'}
          </button>
        </div>
      </div>
    `;
    this.bindStep();
    if (this.step === 'wants') this.mountMap();
  }

  refreshFooter() {
    const next = this.containerEl.querySelector('#onb-next-btn');
    if (next) next.disabled = !this.canContinue();
  }

  setError(msg) {
    this.error = msg || '';
    const el = this.containerEl.querySelector('.onb-error');
    if (el) {
      el.textContent = this.error;
      el.hidden = !this.error;
    }
  }

  stepHtml() {
    const u = this.user;
    const h = u.userHas;
    switch (this.step) {
      case 'account':
        return `
          <div class="onboarding-title">Welcome to NoBroker Swap</div>
          <div class="onboarding-subtitle">Relocating? Swap your rented home with someone moving the other way. No vacant days, no brokerage.</div>

          <button type="button" class="nobroker-sso-btn" id="btn-nobroker-sso" ${u.ssoLinked ? 'hidden' : ''}>
            <img src="https://assets.nobroker.in/static/img/favicon.png" alt="" width="20" height="20" />
            <span>Continue with NoBroker</span>
            <span class="sso-tag">1-Tap</span>
          </button>
          <div class="sso-banner" ${u.ssoLinked ? '' : 'hidden'}>Signed in with NoBroker. We filled in your details and your listed home.</div>

          <div class="onb-divider"><span>or enter your details</span></div>

          <div class="form-group">
            <label class="form-label" for="reg-name">Full name</label>
            <input type="text" class="form-input" id="reg-name" autocomplete="name" placeholder="e.g. Priya Sharma" value="${esc(u.name)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-phone">Mobile number</label>
            <div class="phone-row">
              <button type="button" class="country-code-btn" id="country-code-btn" aria-haspopup="dialog">${esc(u.countryCode)}</button>
              <input type="tel" inputmode="numeric" class="form-input" id="reg-phone" autocomplete="tel-national" placeholder="${u.countryCode === '+91' ? '10-digit number' : 'Phone number'}" value="${esc(u.phone)}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-email">Email</label>
            <input type="email" inputmode="email" class="form-input" id="reg-email" autocomplete="email" placeholder="you@company.com" value="${esc(u.email)}" />
            <div class="form-hint email-status ${this.emailState.status}" id="email-status" ${this.emailState.message ? '' : 'hidden'}>${esc(this.emailState.message)}</div>
          </div>
          <div class="form-group">
            <span class="form-label">I am a</span>
            <div class="role-options" role="radiogroup">
              <button type="button" class="role-option ${u.swapRole === 'tenant' ? 'selected' : ''}" data-role="tenant" role="radio" aria-checked="${u.swapRole === 'tenant'}">
                <strong>Tenant</strong><span>Renting my home, looking for a swap</span>
              </button>
              <button type="button" class="role-option ${u.swapRole === 'owner' ? 'selected' : ''}" data-role="owner" role="radio" aria-checked="${u.swapRole === 'owner'}">
                <strong>Owner</strong><span>I own my home, looking for a swap</span>
              </button>
            </div>
          </div>
        `;

      case 'city': {
        const q = this.citySearch.trim().toLowerCase();
        const tier1 = TIER1_CITIES.filter(c => !q || c.name.toLowerCase().includes(q));
        const others = OTHER_CITIES.filter(c => !q || c.toLowerCase().includes(q));
        return `
          <div class="onboarding-title">Which city is your home in?</div>
          <div class="onboarding-subtitle">This is where the home you are offering for a swap is.</div>
          <div class="city-search">
            ${ICON.search}
            <input type="search" class="form-input" id="city-search" placeholder="Search for your city" value="${esc(this.citySearch)}" autocomplete="off" />
          </div>
          ${tier1.length ? `
            <div class="city-section-label">Popular cities</div>
            <div class="city-grid">
              ${tier1.map(c => `
                <button type="button" class="city-tile ${h.city === c.name ? 'selected' : ''}" data-city="${esc(c.name)}">
                  ${c.icon}<span>${esc(c.name)}</span>
                </button>`).join('')}
            </div>` : ''}
          ${others.length ? `
            <div class="city-section-label">Other cities</div>
            <div class="city-list">
              ${others.map(c => `<button type="button" class="city-row ${h.city === c ? 'selected' : ''}" data-city="${esc(c)}">${esc(c)}</button>`).join('')}
            </div>` : ''}
          ${!tier1.length && !others.length ? `<div class="onboarding-subtitle">No match. Check the spelling, or pick the nearest big city.</div>` : ''}
        `;
      }

      case 'home':
        return `
          <div class="onboarding-title">Tell us about your home</div>
          <div class="onboarding-subtitle">Swappers in other cities will see this on your card. Your city: <strong>${esc(h.city)}</strong></div>

          <div class="form-group">
            <label class="form-label" for="has-title">Listing title</label>
            <input type="text" class="form-input" id="has-title" placeholder="e.g. Sunny 2BHK with balcony near the metro" value="${esc(h.title)}" />
          </div>

          <div class="form-group">
            <label class="form-label" for="has-locality">Locality</label>
            <div class="input-with-action">
              <input type="text" class="form-input" id="has-locality" placeholder="e.g. Koramangala 4th Block" value="${esc(h.locality)}" />
              <button type="button" class="inline-action-btn" id="btn-current-location">${ICON.pin}<span>Use current location</span></button>
            </div>
            <div class="form-hint" id="locality-hint" ${h.lat ? '' : 'hidden'}>${h.lat ? 'Location saved from your device.' : ''}</div>
          </div>

          <div class="form-row-2 tight">
            <div class="form-group">
              <label class="form-label" for="has-rent">Monthly rent (₹)</label>
              <input type="number" inputmode="numeric" class="form-input" id="has-rent" placeholder="e.g. 35000" value="${esc(h.rent)}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="has-bhk">Configuration</label>
              <select class="form-input" id="has-bhk">
                ${['1 BHK', '2 BHK', '3 BHK', '4 BHK'].map(b => `<option ${h.bhk === b ? 'selected' : ''}>${b}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-row-2 tight">
            <div class="form-group">
              <label class="form-label" for="has-furnishing">Furnishing</label>
              <select class="form-input" id="has-furnishing">
                ${['Fully Furnished', 'Semi Furnished', 'Unfurnished'].map(f => `<option ${h.furnishing === f ? 'selected' : ''}>${f}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="has-available">Available from</label>
              <input type="date" class="form-input" id="has-available" value="${esc(h.availableFrom)}" />
            </div>
          </div>

          <div class="form-group">
            <div class="label-row">
              <label class="form-label" for="has-description">Description</label>
              <button type="button" class="inline-action-btn subtle" id="btn-ai-describe">${ICON.spark}<span>Write with AI</span></button>
            </div>
            <textarea class="form-input" id="has-description" rows="4" placeholder="What makes your home great? Light, neighbours, commute, what is nearby. Or add a few notes and tap Write with AI.">${esc(h.description)}</textarea>
          </div>
        `;

      case 'photos': {
        const lim = photoLimits(h.bhk);
        const count = h.photos.length;
        const need = Math.max(0, lim.min - count);
        return `
          <div class="onboarding-title">Add photos of your home</div>
          <div class="onboarding-subtitle">At least ${lim.min}, up to ${lim.max} for a ${esc(h.bhk)}. The first photo is your cover.</div>
          <div class="photo-grid">
            ${h.photos.map((p, i) => `
              <div class="photo-tile">
                <img src="${esc(p.url)}" alt="Home photo ${i + 1}" />
                ${i === 0 ? '<span class="photo-tag">Cover</span>' : ''}
                ${p.source === 'nobroker' ? '<span class="photo-tag alt">From NoBroker</span>' : ''}
                <button type="button" class="photo-remove" data-remove-photo="${i}" aria-label="Remove photo ${i + 1}">${ICON.close}</button>
              </div>`).join('')}
            ${count < lim.max ? `
              <label class="photo-add-tile">
                ${ICON.plus}<span>Add photos</span>
                <input type="file" id="photo-input" accept="image/*" multiple hidden />
              </label>` : ''}
          </div>
          <div class="form-hint">${count} of ${lim.max} added${need ? `, ${need} more needed` : ''}.</div>
        `;
      }

      case 'video': {
        const v = h.video;
        return `
          <div class="onboarding-title">Video tour</div>
          <div class="onboarding-subtitle">Record a walk-through of your home or upload one you already have. Any length, up to ${MAX_VIDEO_MB} MB.</div>
          ${v ? `
            <video class="video-preview" src="${esc(v.url)}" controls playsinline preload="metadata"></video>
            <div class="video-meta">${esc(v.name)} · ${(v.size / 1048576).toFixed(1)} MB</div>
            <div class="verification-status-badge ${this.videoState === 'verified' ? '' : 'pending'}">
              ${this.videoState === 'verified' ? 'Video checked and matched to your photos' : 'Checking video against your photos...'}
            </div>` : ''}
          <div class="video-actions">
            <label class="video-action-btn">
              ${ICON.camera}<span>${v ? 'Record again' : 'Record video'}</span>
              <input type="file" id="video-record" accept="video/*" capture="environment" hidden />
            </label>
            <label class="video-action-btn secondary">
              ${ICON.upload}<span>${v ? 'Choose another' : 'Upload video'}</span>
              <input type="file" id="video-upload" accept="video/*" hidden />
            </label>
          </div>
        `;
      }

      case 'wants':
        return `
          <div class="onboarding-title">What are you looking for?</div>
          <div class="nl-chat-container" id="nl-chat-feed" aria-live="polite">
            ${this.chat.map(m => `<div class="chat-bubble ${m.from}">${esc(m.text)}</div>`).join('')}
          </div>
          <div class="nl-input-box">
            <input type="text" class="nl-input-field" id="nl-user-input" placeholder="e.g. 2BHK near Koregaon Park, Pune under 40k" enterkeyhint="send" />
            <button class="nl-send-btn" id="nl-send-btn" aria-label="Send">${ICON.send}</button>
          </div>
          <div class="wants-map-block">
            <div class="wants-map" id="wants-map" aria-label="Map: tap or drag the pin to set where you want to live"></div>
            <div class="form-hint" id="pin-caption">${this.pinCaptionText()}</div>
            <div class="radius-row">
              <label for="radius-slider">Search within <strong id="radius-value">${this.conversation.wants.radiusKm} km</strong></label>
              <input type="range" id="radius-slider" min="1" max="25" step="1" value="${this.conversation.wants.radiusKm}" />
            </div>
          </div>
          ${this.conversation.isComplete ? '' : '<div class="form-hint" id="wants-finish-hint">Answer the questions above to finish.</div>'}
        `;
      default:
        return '';
    }
  }

  canContinue() {
    const u = this.user;
    const h = u.userHas;
    switch (this.step) {
      case 'account': return !!u.name.trim() && !!u.swapRole && this.phoneValid() && (!REQUIRE_EMAIL_VERIFICATION || this.emailState.status === 'valid');
      case 'city': return !!h.city;
      case 'home': return !!h.title.trim() && !!h.locality.trim() && Number(h.rent) > 0;
      case 'photos': return h.photos.length >= photoLimits(h.bhk).min;
      case 'video': return this.videoState === 'verified';
      case 'wants': return this.conversation.isComplete;
      default: return true;
    }
  }

  // ---------- Events ----------

  bindStep() {
    const $ = (sel) => this.containerEl.querySelector(sel);
    const u = this.user;
    const h = u.userHas;

    $('#onb-next-btn').addEventListener('click', () => this.next());
    const back = $('#onb-back-btn');
    if (back) back.addEventListener('click', () => {
      this.setError('');
      this.stepIndex--;
      this.render();
    });

    const bindInput = (sel, apply) => {
      const el = $(sel);
      if (el) el.addEventListener('input', () => {
        apply(el.value);
        this.refreshFooter();
      });
    };

    if (this.step === 'account') {
      bindInput('#reg-name', v => { u.name = v; });
      bindInput('#reg-phone', v => { u.phone = v.replace(/[^\d\s-]/g, ''); });
      bindInput('#reg-email', v => { u.email = v.trim(); this.checkEmailSoon(); });
      $('#country-code-btn').addEventListener('click', () => this.openCountryPicker());
      if (u.email && this.emailState.value !== u.email) this.checkEmailSoon(0);
      this.containerEl.querySelectorAll('.role-option').forEach(btn => btn.addEventListener('click', () => {
        u.swapRole = btn.dataset.role;
        this.containerEl.querySelectorAll('.role-option').forEach(b => {
          b.classList.toggle('selected', b === btn);
          b.setAttribute('aria-checked', String(b === btn));
        });
        this.refreshFooter();
      }));
      $('#btn-nobroker-sso').addEventListener('click', (e) => this.nobrokerSso(e.currentTarget));
    }

    if (this.step === 'city') {
      const search = $('#city-search');
      search.addEventListener('input', () => {
        this.citySearch = search.value;
        const pos = search.selectionStart;
        this.render();
        const again = this.containerEl.querySelector('#city-search');
        again.focus();
        again.setSelectionRange(pos, pos);
      });
      this.containerEl.querySelectorAll('[data-city]').forEach(btn => btn.addEventListener('click', () => {
        h.city = btn.dataset.city;
        this.containerEl.querySelectorAll('[data-city]').forEach(b => b.classList.toggle('selected', b === btn));
        this.refreshFooter();
      }));
    }

    if (this.step === 'home') {
      bindInput('#has-title', v => { h.title = v; });
      bindInput('#has-locality', v => { h.locality = v; h.lat = null; h.lng = null; });
      bindInput('#has-rent', v => { h.rent = parseInt(v, 10) || ''; });
      bindInput('#has-available', v => { h.availableFrom = v; });
      bindInput('#has-description', v => { h.description = v; });
      $('#has-bhk').addEventListener('change', (e) => { h.bhk = e.target.value; });
      $('#has-furnishing').addEventListener('change', (e) => { h.furnishing = e.target.value; });
      $('#btn-current-location').addEventListener('click', (e) => this.useCurrentLocation(e.currentTarget));
      $('#btn-ai-describe').addEventListener('click', (e) => this.aiDescribe(e.currentTarget));
    }

    if (this.step === 'photos') {
      const input = $('#photo-input');
      if (input) input.addEventListener('change', () => this.addPhotos(input.files));
      this.containerEl.querySelectorAll('[data-remove-photo]').forEach(btn => btn.addEventListener('click', () => {
        const [removed] = h.photos.splice(Number(btn.dataset.removePhoto), 1);
        if (removed && removed.source === 'upload') URL.revokeObjectURL(removed.url);
        this.render();
      }));
    }

    if (this.step === 'video') {
      ['#video-record', '#video-upload'].forEach(sel => {
        const input = $(sel);
        input.addEventListener('change', () => input.files[0] && this.setVideo(input.files[0]));
      });
    }

    if (this.step === 'wants') {
      if (this.chat.length === 0) {
        this.pushChat('assistant', this.conversation.opening());
      }
      const input = $('#nl-user-input');
      const send = () => {
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        this.sendWants(text);
      };
      $('#nl-send-btn').addEventListener('click', send);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
      const slider = $('#radius-slider');
      slider.addEventListener('input', () => {
        this.conversation.setRadius(slider.value);
        $('#radius-value').textContent = `${slider.value} km`;
        if (this.map) this.map.setRadius(Number(slider.value));
        this.updatePinCaption();
      });
      this.scrollChat();
    }
  }

  next() {
    if (!this.canContinue()) return;
    this.setError('');
    if (this.stepIndex < STEPS.length - 1) {
      this.stepIndex++;
      this.render();
      this.containerEl.querySelector('.onboarding-body').scrollTop = 0;
      return;
    }
    this.finish();
  }

  async finish() {
    if (this.saving) return;
    this.saving = true;
    const btn = this.containerEl.querySelector('#onb-next-btn');
    btn.disabled = true;
    btn.textContent = 'Creating your profile...';
    this.setError('');
    const u = this.user;
    u.userWants = { ...this.conversation.wants };
    try {
      // Upload photos picked on this device so other swappers can see them
      const pending = u.userHas.photos.filter(p => p.url.startsWith('blob:'));
      let done = 0;
      for (const p of pending) {
        done++;
        btn.textContent = `Uploading photo ${done} of ${pending.length}...`;
        const blob = await (await fetch(p.url)).blob();
        const res = await fetchWithRetry(`${getApiBase()}/api/uploads`, { method: 'POST', headers: { 'Content-Type': blob.type || 'image/jpeg' }, body: blob });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.error || 'A photo could not be uploaded. Remove it and add a smaller one, then tap Finish again.');
        URL.revokeObjectURL(p.url);
        p.url = `${getApiBase()}${data.url}`;
        p.path = data.url;
      }
      btn.textContent = 'Creating your profile...';
      const res = await fetchWithRetry(`${getApiBase()}/api/users/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: { id: u.id, name: u.name, email: u.email, phone: `${u.countryCode} ${u.phone}`.trim(), swapRole: u.swapRole, avatar: u.avatar },
          has: { ...u.userHas, video: undefined, photos: u.userHas.photos.map(p => p.path || p.url) },
          wants: u.userWants
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not create your profile');
      u.id = data.userId;
      u.propertyId = data.propertyId;
      // The backend geocodes a typed-in locality; use its coordinates for distance matching
      if (data.profile && data.profile.userHas) {
        u.userHas.lat = data.profile.userHas.lat;
        u.userHas.lng = data.profile.userHas.lng;
      }
      u.listingStatus = 'active';
      saveSession(u.id, data.token);
    } catch (e) {
      this.saving = false;
      btn.disabled = false;
      btn.textContent = 'Finish';
      this.setError(friendlyError(e, 'Could not create your profile. Try again.'));
      return;
    }
    this.db.currentUser = {
      ...this.db.currentUser,
      ...u,
      phone: `${u.countryCode} ${u.phone}`.trim(),
      plan: 'free',
      role: u.swapRole === 'owner' ? 'Owner' : 'Tenant'
    };
    this.hide();
    if (this.onComplete) this.onComplete(this.db.currentUser);
  }

  phoneValid() {
    const digits = this.user.phone.replace(/\D/g, '');
    return this.user.countryCode === '+91' ? /^[6-9]\d{9}$/.test(digits) : digits.length >= 6 && digits.length <= 14;
  }

  // Email check: format first, then the backend confirms the domain can receive mail (MX lookup)
  checkEmailSoon(delay = 600) {
    clearTimeout(this.emailTimer);
    if (!REQUIRE_EMAIL_VERIFICATION) {
      this.emailState = { value: this.user.email, status: 'idle', message: '' };
      const el = this.containerEl.querySelector('#email-status');
      if (el) el.hidden = true;
      this.refreshFooter();
      return;
    }
    const email = this.user.email;
    const show = (status, message) => {
      this.emailState = { value: email, status, message };
      const el = this.containerEl.querySelector('#email-status');
      if (el) {
        el.textContent = message;
        el.hidden = !message;
        el.className = `form-hint email-status ${status}`;
      }
      this.refreshFooter();
    };
    if (!email) return show('idle', '');
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return show('invalid', 'Enter a full email address, like you@company.com');
    show('checking', 'Checking email...');
    this.emailTimer = setTimeout(async () => {
      try {
        const res = await fetch(`${getApiBase()}/api/verify/email`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
        const data = await res.json();
        if (this.user.email !== email) return;
        show(data.valid ? 'valid' : 'invalid', data.valid ? 'Email verified' : data.reason);
      } catch {
        show('invalid', 'Could not check the email right now. Try again.');
      }
    }, delay);
  }

  openCountryPicker() {
    const sheet = document.createElement('div');
    sheet.className = 'modal-backdrop country-backdrop';
    sheet.innerHTML = `
      <div class="swap-dna-sheet country-sheet" role="dialog" aria-label="Choose country code">
        <div class="swap-dna-header">
          <div class="swap-dna-title">Country code</div>
          <button class="chat-close-btn" aria-label="Close"></button>
        </div>
        <div class="country-search"><input type="search" class="form-input" placeholder="Search country or code" autocomplete="off" /></div>
        <ul class="country-list"></ul>
      </div>`;
    document.body.appendChild(sheet);
    const list = sheet.querySelector('.country-list');
    const draw = (q = '') => {
      const lq = q.toLowerCase();
      list.innerHTML = COUNTRY_CODES.filter(c => !lq || c.name.toLowerCase().includes(lq) || c.code.includes(lq))
        .map(c => `<li><button type="button" class="country-row ${c.code === this.user.countryCode ? 'selected' : ''}" data-code="${c.code}"><span>${esc(c.name)}</span><span>${c.code}</span></button></li>`).join('');
    };
    draw();
    const close = () => sheet.remove();
    sheet.querySelector('.chat-close-btn').addEventListener('click', close);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); });
    sheet.querySelector('input').addEventListener('input', (e) => draw(e.target.value));
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-code]');
      if (!btn) return;
      this.user.countryCode = btn.dataset.code;
      close();
      this.render();
    });
  }

  pinCaptionText() {
    const w = this.conversation.wants;
    if (!w.pin) return 'Tap the map to drop a pin where you want to live.';
    return `Pin: ${w.pinLabel || w.targetCity || 'selected spot'}${w.targetCity && w.pinLabel ? `, ${w.targetCity}` : ''} · within ${w.radiusKm} km`;
  }

  updatePinCaption() {
    const el = this.containerEl.querySelector('#pin-caption');
    if (el) el.textContent = this.pinCaptionText();
  }

  // ---------- Step actions ----------

  async nobrokerSso(btn) {
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Connecting to NoBroker...';
    try {
      const res = await fetch(`${getApiBase()}/api/auth/nobroker-sso`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ssoSource: 'nobroker_main_app' })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const v = data.verifiedUser;
      // The SSO token lets sign-up update this existing NoBroker account (and only this one)
      setPendingToken(data.token);
      const u = this.user;
      u.id = v.id;
      u.name = v.name;
      u.phone = v.phone;
      u.email = v.email;
      u.avatar = v.avatar;
      u.swapRole = u.swapRole || 'tenant';
      u.ssoLinked = true;
      // Import the home already listed on NoBroker, including its photos and details
      const listing = (this.db.swapCandidates || []).find(c => c.ownerId === v.id);
      const lh = listing ? listing.userHas : {};
      Object.assign(u.userHas, {
        title: v.hasProperty.title,
        city: v.hasProperty.city,
        locality: v.hasProperty.locality,
        rent: v.hasProperty.rent,
        bhk: v.hasProperty.bhk,
        deposit: v.hasProperty.deposit,
        furnishing: lh.furnishing || u.userHas.furnishing,
        lat: lh.lat ?? null,
        lng: lh.lng ?? null,
        vibe: lh.vibe || {},
        furnitureAvailable: lh.furnitureAvailable || [],
        amenities: lh.amenities || [],
        sqft: lh.sqft,
        photos: (lh.photos || []).map(url => ({ url, source: 'nobroker' }))
      });
      this.render();
    } catch (e) {
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Continue with NoBroker';
      this.setError('Could not reach NoBroker. Check your connection, or enter your details below.');
    }
  }

  async useCurrentLocation(btn) {
    const label = btn.querySelector('span');
    const hint = this.containerEl.querySelector('#locality-hint');
    btn.disabled = true;
    label.textContent = 'Finding you...';
    this.setError('');
    try {
      const pos = await currentPosition();
      const place = await reversePlace(pos.lat, pos.lng);
      const h = this.user.userHas;
      h.lat = pos.lat;
      h.lng = pos.lng;
      h.locality = place.locality || place.name;
      this.containerEl.querySelector('#has-locality').value = h.locality;
      hint.hidden = false;
      hint.textContent = place.city && place.city !== h.city
        ? `This location is in ${place.city}, but your city is ${h.city}. Go back to change the city if needed.`
        : `Location saved: ${place.displayName.split(',').slice(0, 3).join(',')}`;
      this.refreshFooter();
    } catch (e) {
      this.setError(e.message);
    } finally {
      btn.disabled = false;
      label.textContent = 'Use current location';
    }
  }

  async aiDescribe(btn) {
    const h = this.user.userHas;
    const label = btn.querySelector('span');
    btn.disabled = true;
    label.textContent = 'Writing...';
    this.setError('');
    try {
      const res = await fetch(`${getApiBase()}/api/ai/describe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: h.title, city: h.city, locality: h.locality, bhk: h.bhk, rent: h.rent, furnishing: h.furnishing, notes: h.description })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'The AI could not write a description');
      h.description = data.description;
      this.containerEl.querySelector('#has-description').value = h.description;
    } catch (e) {
      this.setError(e.message);
    } finally {
      btn.disabled = false;
      label.textContent = 'Write with AI';
    }
  }

  async addPhotos(fileList) {
    const h = this.user.userHas;
    const lim = photoLimits(h.bhk);
    const files = [...fileList].filter(f => f.type.startsWith('image/'));
    const room = lim.max - h.photos.length;
    this.setError('');
    const hint = this.containerEl.querySelector('.form-hint');
    if (hint) hint.textContent = 'Preparing photos...';
    // Shrink first so previews are instant and the upload at Finish is small
    for (const f of files.slice(0, room)) {
      const small = await shrinkImage(f);
      h.photos.push({ url: URL.createObjectURL(small), name: small.name, size: small.size, source: 'upload' });
    }
    this.render();
    if (files.length > room) this.setError(`Only ${lim.max} photos are allowed for a ${h.bhk}. ${files.length - room} were not added.`);
  }

  setVideo(file) {
    this.setError('');
    if (!file.type.startsWith('video/')) {
      this.setError('That file is not a video.');
      return;
    }
    if (file.size > MAX_VIDEO_MB * 1048576) {
      this.setError(`This video is ${(file.size / 1048576).toFixed(0)} MB. The limit is ${MAX_VIDEO_MB} MB. Record a shorter clip or compress it.`);
      return;
    }
    const h = this.user.userHas;
    if (h.video) URL.revokeObjectURL(h.video.url);
    h.video = { url: URL.createObjectURL(file), name: file.name || 'Recorded video', size: file.size };
    this.videoState = 'checking';
    this.render();
    // Prototype: stands in for comparing video frames with the uploaded photos
    setTimeout(() => {
      if (this.step !== 'video' || !h.video) return;
      this.videoState = 'verified';
      this.render();
    }, 2500);
  }

  pushChat(from, text) {
    this.chat.push({ from, text });
    const feed = this.containerEl.querySelector('#nl-chat-feed');
    if (feed) {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${from}`;
      bubble.textContent = text;
      feed.appendChild(bubble);
      this.scrollChat();
    }
  }

  scrollChat() {
    const feed = this.containerEl.querySelector('#nl-chat-feed');
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  async sendWants(text) {
    this.pushChat('user', text);
    const typing = document.createElement('div');
    typing.className = 'chat-bubble assistant typing';
    typing.textContent = '...';
    this.containerEl.querySelector('#nl-chat-feed').appendChild(typing);
    this.scrollChat();
    const { replies, pinChanged } = await this.conversation.handle(text);
    typing.remove();
    replies.forEach(r => this.pushChat('assistant', r));
    if (pinChanged && this.map) {
      const p = this.conversation.wants.pin;
      this.map.setPin(p.lat, p.lng);
    }
    this.updatePinCaption();
    this.afterWantsChange();
  }

  afterWantsChange() {
    this.refreshFooter();
    const hint = this.containerEl.querySelector('#wants-finish-hint');
    if (hint && this.conversation.isComplete) hint.remove();
  }

  async mountMap() {
    const { createPinMap } = await import('./locationMap.js');
    const el = this.containerEl.querySelector('#wants-map');
    if (!el || this.step !== 'wants') return;
    this.map = createPinMap(el, {
      pin: this.conversation.wants.pin || null,
      radiusKm: this.conversation.wants.radiusKm,
      onPinChange: async (lat, lng) => {
        let place = {};
        try {
          place = await reversePlace(lat, lng);
        } catch {
          // Keep the pin even when the name lookup fails
        }
        const wasMissing = !this.conversation.wants.pin;
        this.conversation.setPin(lat, lng, place);
        const msg = this.conversation.afterMapPin(wasMissing);
        if (msg) this.pushChat('assistant', msg);
        this.updatePinCaption();
        this.afterWantsChange();
      }
    });
    setTimeout(() => this.map && this.map.invalidate(), 150);
  }
}
