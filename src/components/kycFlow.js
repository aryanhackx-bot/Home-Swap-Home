// Profile verification after onboarding: Aadhaar eKYC (OTP) + current property document.
// Prototype: the OTP and document checks are simulated; completing them marks the profile verified.

import { getApiBase } from '../config/apiBase.js';

const MAX_DOC_MB = 10;
const DOC_TYPES = ['Rent agreement', 'Property tax receipt', 'Electricity bill', 'Sale deed'];

export class KycFlow {
  constructor(database, onVerified = () => {}) {
    this.db = database;
    this.onVerified = onVerified;
    this.step = this.db.currentUser?.verified ? 'done' : 'aadhaar';
    this.aadhaar = '';
    this.docType = DOC_TYPES[0];
    this.doc = null;
    this.error = '';
    this.el = document.createElement('div');
    this.el.className = 'modal-backdrop';
    this.el.id = 'kyc-modal';
  }

  show() {
    document.body.appendChild(this.el);
    this.render();
  }

  hide() {
    this.el.remove();
  }

  render() {
    const steps = ['aadhaar', 'otp', 'document', 'done'];
    const at = steps.indexOf(this.step);
    this.el.innerHTML = `
      <div class="swap-dna-sheet kyc-sheet" role="dialog" aria-labelledby="kyc-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="kyc-title">Verify your profile</div>
          <button class="chat-close-btn" id="kyc-close" aria-label="Close"></button>
        </div>
        <div class="kyc-progress">${[0, 1, 2].map(i => `<span class="${i < at ? 'done' : i === at ? 'active' : ''}"></span>`).join('')}</div>
        <div class="swap-dna-body">${this.bodyHtml()}
          <div class="onb-error" role="alert" ${this.error ? '' : 'hidden'}>${this.error}</div>
        </div>
        <div class="kyc-footer">${this.footerHtml()}</div>
      </div>
    `;
    this.bind();
  }

  bodyHtml() {
    switch (this.step) {
      case 'aadhaar':
        return `
          <p class="kyc-lead">Verified profiles get a green badge on their card and far more swap requests. It takes about two minutes.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-aadhaar">Aadhaar number</label>
            <input class="form-input" id="kyc-aadhaar" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="12-digit Aadhaar number" value="${this.aadhaar}" />
          </div>
          <label class="kyc-consent"><input type="checkbox" id="kyc-consent" /> I agree to share my Aadhaar details with Home-Swap-Home for identity verification (eKYC).</label>`;
      case 'otp':
        return `
          <p class="kyc-lead">Enter the 6-digit OTP sent to the mobile number linked to Aadhaar ending ${this.aadhaar.slice(-4)}.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-otp">OTP</label>
            <input class="form-input kyc-otp" id="kyc-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit OTP" />
          </div>
          <div class="form-hint">Prototype: any 6 digits are accepted.</div>`;
      case 'document':
        return `
          <p class="kyc-lead">Upload a document for your current home, so swappers know it is really yours to swap.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-doctype">Document type</label>
            <select class="form-input" id="kyc-doctype">${DOC_TYPES.map(t => `<option ${t === this.docType ? 'selected' : ''}>${t}</option>`).join('')}</select>
          </div>
          <label class="kyc-upload">
            <input type="file" id="kyc-file" accept="application/pdf,image/*" hidden />
            <span>${this.doc ? `${this.doc.name} · ${(this.doc.size / 1048576).toFixed(1)} MB` : `Choose a PDF or photo (up to ${MAX_DOC_MB} MB)`}</span>
          </label>`;
      default:
        return `
          <div class="kyc-done">
            <div class="kyc-done-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
            <div class="kyc-done-title">Your profile is verified</div>
            <p class="kyc-lead">Your card now shows the green Home-Swap-Home verified badge to other swappers.</p>
          </div>`;
    }
  }

  footerHtml() {
    if (this.step === 'done') return '<button class="primary-pill-btn" id="kyc-finish">Done</button>';
    const label = { aadhaar: 'Send OTP', otp: 'Verify OTP', document: 'Submit document' }[this.step];
    return `<button class="secondary-pill-btn" id="kyc-later">Later</button><button class="primary-pill-btn" id="kyc-next">${label}</button>`;
  }

  bind() {
    const $ = (s) => this.el.querySelector(s);
    $('#kyc-close').addEventListener('click', () => this.hide());
    const later = $('#kyc-later');
    if (later) later.addEventListener('click', () => this.hide());
    const finish = $('#kyc-finish');
    if (finish) finish.addEventListener('click', () => this.hide());
    const next = $('#kyc-next');
    if (next) next.addEventListener('click', () => this.advance());

    if (this.step === 'aadhaar') {
      const input = $('#kyc-aadhaar');
      input.addEventListener('input', () => {
        const digits = input.value.replace(/\D/g, '').slice(0, 12);
        this.aadhaar = digits;
        input.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      });
    }
    if (this.step === 'document') {
      $('#kyc-doctype').addEventListener('change', (e) => { this.docType = e.target.value; });
      $('#kyc-file').addEventListener('change', (e) => {
        const f = e.target.files[0];
        if (!f) return;
        if (f.size > MAX_DOC_MB * 1048576) {
          this.error = `That file is ${(f.size / 1048576).toFixed(0)} MB. The limit is ${MAX_DOC_MB} MB.`;
          this.doc = null;
        } else {
          this.error = '';
          this.doc = { name: f.name, size: f.size };
        }
        this.render();
      });
    }
  }

  advance() {
    const $ = (s) => this.el.querySelector(s);
    this.error = '';
    if (this.step === 'aadhaar') {
      if (this.aadhaar.length !== 12) this.error = 'Enter all 12 digits of your Aadhaar number.';
      else if (!$('#kyc-consent').checked) this.error = 'Tick the consent box to continue.';
      else this.step = 'otp';
    } else if (this.step === 'otp') {
      if (!/^\d{6}$/.test($('#kyc-otp').value)) this.error = 'Enter the 6-digit OTP.';
      else this.step = 'document';
    } else if (this.step === 'document') {
      if (!this.doc) this.error = 'Choose a document to upload.';
      else {
        const user = this.db.currentUser;
        user.verified = true;
        user.kyc = { aadhaarLast4: this.aadhaar.slice(-4), documentType: this.docType, documentName: this.doc.name, verifiedAt: new Date().toISOString() };
        if (user.userHas) user.userHas.verified = 1;
        if (user.id) {
          fetch(`${getApiBase()}/api/users/${encodeURIComponent(user.id)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ kyc: user.kyc })
          }).catch(() => {});
        }
        fetch(`${getApiBase()}/api/events/log`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ eventType: 'ui_interaction', source: 'KYC', payload: { action: 'PROFILE_VERIFIED', documentType: this.docType } })
        }).catch(() => {});
        this.step = 'done';
        this.onVerified();
      }
    }
    this.render();
  }
}
