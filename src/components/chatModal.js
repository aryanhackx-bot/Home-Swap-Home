// Swap chat between two matched swappers, stored on the backend and synced by polling.
// - A caution banner asks both people to keep personal details private until an AI-drafted
//   legal document exists AND the AI sees a casual agreement; it disappears once both are true.
// - The AI can be summoned with slash commands (/ai, /summary, /draft, /intent) or the AI panel.
// - Tapping the partner opens the swap status: still deciding, moving (OTP exchange), swapped.

import { getApiBase } from '../config/apiBase.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DRAFTS = {
  agreement: 'Swap agreement terms',
  checklist: 'Move-in handover checklist',
  noc: 'Landlord NOC request letter'
};

const COMMANDS = [
  { cmd: '/ai', hint: '/ai your question', desc: 'Ask the AI assistant anything about this swap' },
  { cmd: '/summary', hint: '/summary', desc: 'Summarise what you have agreed so far' },
  { cmd: '/draft', hint: '/draft agreement | checklist | noc', desc: 'Draft a document from this chat' },
  { cmd: '/intent', hint: '/intent', desc: 'Check where you both stand' },
  { cmd: '/help', hint: '/help', desc: 'Show these commands' }
];

const RELATIONSHIPS = [
  { id: 'deciding', label: 'Still deciding', desc: 'You are talking and have not committed yet.' },
  { id: 'moving', label: 'In the process of moving', desc: 'You have agreed to swap. Confirm with a one-time code; both listings leave Explore.' },
  { id: 'swapped', label: 'Swapped', desc: 'You have both moved in. Your data stays; your listing stays hidden.' }
];

export class ChatModal {
  constructor(database, match, { onChanged = () => {} } = {}) {
    this.db = database;
    this.match = match;
    this.onChanged = onChanged;
    this.messages = [];
    this.lastMs = 0;
    this.poll = null;
    this.busy = false;
    this.el = document.createElement('div');
    this.el.className = 'modal-backdrop chat-backdrop';
    this.el.id = 'chat-modal-root';
  }

  get userId() {
    return this.db.currentUser.id;
  }

  get partnerFirst() {
    return (this.match.partner?.name || 'your match').split(' ')[0];
  }

  api(path, opts = {}) {
    return fetch(`${getApiBase()}/api/matches/${encodeURIComponent(this.match.id)}${path}`, {
      ...opts,
      headers: { 'Content-Type': 'application/json' }
    }).then(async r => {
      const data = await r.json();
      if (!r.ok || !data.success) throw new Error(data.error || 'Something went wrong');
      return data;
    });
  }

  async show() {
    document.body.appendChild(this.el);
    this.render();
    await this.refresh();
    this.poll = setInterval(() => this.refresh(), 2500);
  }

  hide() {
    clearInterval(this.poll);
    this.el.remove();
    this.onChanged();
  }

  render() {
    const m = this.match;
    const p = m.partner || {};
    const prop = m.partnerProperty || {};
    this.el.innerHTML = `
      <div class="chat-modal-window">
        <div class="chat-modal-header">
          <button class="chat-user-profile chat-profile-btn" id="chat-profile-btn" aria-label="Swap status with ${esc(p.name)}">
            ${p.avatar ? `<img src="${esc(p.avatar)}" alt="" class="chat-avatar" />` : `<div class="chat-avatar initials">${esc((p.name || '?').slice(0, 1))}</div>`}
            <div>
              <div class="chat-name">${esc(p.name)}</div>
              <div class="chat-status-sub">${esc(RELATIONSHIPS.find(r => r.id === m.relationship)?.label || 'Still deciding')} · tap to change</div>
            </div>
          </button>
          <div class="chat-header-actions">
            <button class="chat-ai-btn" id="chat-ai-btn" aria-expanded="false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
              <span>AI</span>
            </button>
            <button class="chat-close-btn" id="chat-close-btn" aria-label="Close chat"></button>
          </div>
        </div>

        <div class="chat-caution" ${m.cautionActive ? '' : 'hidden'}>
          <strong>Keep personal details private.</strong> Do not share phone numbers, addresses, ID or bank details until you have drafted a legal document together and casually agreed on the swap. The AI monitors this chat to help you draft it and understand where you both stand.
          <div class="chat-caution-steps">
            <span class="${m.draftCreated ? 'done' : ''}">${m.draftCreated ? 'Draft created' : 'No draft yet (try /draft agreement)'}</span>
            <span class="${m.agreementReached ? 'done' : ''}">${m.agreementReached ? 'Agreement reached' : 'No agreement yet'}</span>
          </div>
        </div>

        <div class="chat-ai-panel" hidden>
          <div class="chat-ai-actions">
            <button class="chat-ai-chip" data-ai="summary">Summarise</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="agreement">Draft agreement</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="checklist">Handover checklist</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="noc">Landlord NOC letter</button>
            <button class="chat-ai-chip" data-ai="intent">Where do we stand?</button>
          </div>
          <div class="form-hint">Tip: type / in the message box to use these as commands.</div>
        </div>

        <div class="chat-messages-feed" id="chat-feed-box" aria-live="polite">
          ${prop.title ? `<div class="chat-home-strip">${esc(p.name)}'s home: ${esc(prop.title)}, ${esc(prop.locality)}</div>` : ''}
        </div>

        <div class="chat-warning" role="alert" hidden></div>
        <ul class="slash-menu" hidden></ul>

        <div class="chat-input-bar">
          <input type="text" class="chat-text-input" id="chat-user-input" placeholder="Message ${esc(this.partnerFirst)}, or type / for AI" enterkeyhint="send" autocomplete="off" />
          <button class="chat-send-btn" id="chat-send-btn" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    `;
    this.messages.forEach(msg => this.appendBubble(msg));
    this.bind();
    this.scrollFeed();
  }

  bubbleHtml(m) {
    if (m.sender === 'ai') {
      return `<div class="chat-bubble-row ai"><div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${esc(m.text)}</div><div class="chat-msg-time">${esc(m.time)}</div></div>`;
    }
    const cls = m.sender === 'user' ? 'sent' : m.sender === 'system' ? 'system' : 'received';
    return `<div class="chat-bubble-row ${cls}"><div class="chat-msg-text">${esc(m.text)}</div><div class="chat-msg-time">${esc(m.time)}</div></div>`;
  }

  appendBubble(m) {
    const feed = this.el.querySelector('#chat-feed-box');
    if (feed) feed.insertAdjacentHTML('beforeend', this.bubbleHtml(m));
  }

  scrollFeed() {
    const feed = this.el.querySelector('#chat-feed-box');
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  async refresh() {
    try {
      const data = await this.api(`/messages?userId=${encodeURIComponent(this.userId)}&since=${this.lastMs}`);
      if (data.messages.length) {
        data.messages.forEach(m => {
          this.messages.push(m);
          this.appendBubble(m);
          this.lastMs = Math.max(this.lastMs, m.createdMs || 0);
        });
        this.scrollFeed();
      }
      this.updateMatch(data.match);
    } catch {
      // Keep the chat open; the next poll retries
    }
  }

  updateMatch(match) {
    const changed = JSON.stringify([match.relationship, match.cautionActive, match.draftCreated, match.agreementReached]) !==
      JSON.stringify([this.match.relationship, this.match.cautionActive, this.match.draftCreated, this.match.agreementReached]);
    this.match = match;
    if (!changed) return;
    const caution = this.el.querySelector('.chat-caution');
    if (caution) {
      caution.hidden = !match.cautionActive;
      const steps = caution.querySelectorAll('.chat-caution-steps span');
      steps[0].className = match.draftCreated ? 'done' : '';
      steps[0].textContent = match.draftCreated ? 'Draft created' : 'No draft yet (try /draft agreement)';
      steps[1].className = match.agreementReached ? 'done' : '';
      steps[1].textContent = match.agreementReached ? 'Agreement reached' : 'No agreement yet';
    }
    const sub = this.el.querySelector('.chat-status-sub');
    if (sub) sub.textContent = `${RELATIONSHIPS.find(r => r.id === match.relationship)?.label || 'Still deciding'} · tap to change`;
    if (this.statusSheet) this.renderStatusSheet();
  }

  bind() {
    const $ = (s) => this.el.querySelector(s);
    $('#chat-close-btn').addEventListener('click', () => this.hide());
    $('#chat-profile-btn').addEventListener('click', () => this.openStatusSheet());
    $('#chat-ai-btn').addEventListener('click', () => {
      const panel = $('.chat-ai-panel');
      panel.hidden = !panel.hidden;
      $('#chat-ai-btn').setAttribute('aria-expanded', String(!panel.hidden));
    });
    this.el.querySelectorAll('[data-ai]').forEach(btn => btn.addEventListener('click', () => {
      $('.chat-ai-panel').hidden = true;
      this.runAi(btn.dataset.ai, '', btn.dataset.draft);
    }));

    const input = $('#chat-user-input');
    const menu = $('.slash-menu');
    input.addEventListener('input', () => {
      const v = input.value;
      if (v.startsWith('/') && !v.includes(' ')) {
        const opts = COMMANDS.filter(c => c.cmd.startsWith(v.toLowerCase()));
        menu.innerHTML = opts.map(c => `<li><button type="button" data-cmd="${c.cmd}"><strong>${esc(c.hint)}</strong><span>${esc(c.desc)}</span></button></li>`).join('');
        menu.hidden = opts.length === 0;
      } else {
        menu.hidden = true;
      }
    });
    menu.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd]');
      if (!btn) return;
      input.value = `${btn.dataset.cmd} `;
      menu.hidden = true;
      input.focus();
    });
    const submit = () => {
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      menu.hidden = true;
      if (text.startsWith('/')) this.runCommand(text);
      else this.send(text);
    };
    $('#chat-send-btn').addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  }

  showWarning(text) {
    const w = this.el.querySelector('.chat-warning');
    w.textContent = text;
    w.hidden = !text;
    if (text) setTimeout(() => { w.hidden = true; }, 9000);
  }

  async send(text) {
    try {
      const data = await this.api('/messages', { method: 'POST', body: JSON.stringify({ userId: this.userId, text }) });
      if (data.warning) this.showWarning(data.warning);
      await this.refresh();
    } catch (e) {
      this.showWarning(e.message);
    }
  }

  runCommand(text) {
    const [cmd, ...rest] = text.split(/\s+/);
    const arg = rest.join(' ').trim();
    switch (cmd.toLowerCase()) {
      case '/ai':
        if (!arg) return this.showWarning('Add your question after /ai, for example: /ai what should we check before signing?');
        return this.runAi('ask', arg);
      case '/summary':
        return this.runAi('summary');
      case '/draft': {
        const key = Object.keys(DRAFTS).find(k => arg.toLowerCase().startsWith(k)) || 'agreement';
        return this.runAi('draft', '', key);
      }
      case '/intent':
        return this.runAi('intent');
      case '/help':
        this.appendBubble({ sender: 'system', text: COMMANDS.map(c => `${c.hint}: ${c.desc}`).join('\n'), time: '' });
        return this.scrollFeed();
      default:
        return this.showWarning(`Unknown command ${cmd}. Type /help to see the commands.`);
    }
  }

  async runAi(mode, prompt = '', draftKey = '') {
    if (this.busy) return;
    this.busy = true;
    const draftType = DRAFTS[draftKey] || '';
    const pending = document.createElement('div');
    pending.className = 'chat-bubble-row ai pending';
    pending.innerHTML = `<div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${mode === 'draft' ? `Drafting ${esc(draftType)}...` : 'Thinking...'}</div>`;
    this.el.querySelector('#chat-feed-box').appendChild(pending);
    this.scrollFeed();
    try {
      const data = await this.api('/ai', { method: 'POST', body: JSON.stringify({ userId: this.userId, mode, prompt, draftType }) });
      pending.remove();
      this.updateMatch(data.match);
      await this.refresh();
    } catch (e) {
      pending.remove();
      this.showWarning(e.message);
    } finally {
      this.busy = false;
    }
  }

  // ---------- Swap status sheet ----------

  openStatusSheet() {
    this.statusSheet = document.createElement('div');
    this.statusSheet.className = 'modal-backdrop status-backdrop';
    document.body.appendChild(this.statusSheet);
    this.statusError = '';
    this.renderStatusSheet();
  }

  closeStatusSheet() {
    if (this.statusSheet) this.statusSheet.remove();
    this.statusSheet = null;
  }

  renderStatusSheet() {
    const m = this.match;
    const prop = m.partnerProperty || {};
    this.statusSheet.innerHTML = `
      <div class="swap-dna-sheet status-sheet" role="dialog" aria-label="Swap status">
        <div class="swap-dna-header">
          <div class="swap-dna-title">${esc(m.partner?.name)}</div>
          <button class="chat-close-btn" id="status-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          ${prop.title ? `<div class="status-home">${prop.photo ? `<img src="${esc(prop.photo)}" alt="" />` : ''}<div><strong>${esc(prop.title)}</strong><span>${esc(prop.locality)}, ${esc(prop.city)} · ₹${Number(prop.rent || 0).toLocaleString('en-IN')}/month</span></div></div>` : ''}
          <div class="form-label">Where are you with ${esc(this.partnerFirst)}?</div>
          <div class="status-options" role="radiogroup">
            ${RELATIONSHIPS.map(r => `
              <button type="button" class="status-option ${m.relationship === r.id ? 'selected' : ''}" data-status="${r.id}" role="radio" aria-checked="${m.relationship === r.id}"
                ${r.id === 'swapped' && m.relationship !== 'moving' && m.relationship !== 'swapped' ? 'disabled' : ''}>
                <strong>${r.label}</strong><span>${r.desc}</span>
              </button>`).join('')}
          </div>
          ${m.myOtp ? `<div class="status-note">Your code is ready in <strong>My Profile</strong>. Share it with ${esc(this.partnerFirst)} on a call or in person. It expires in 5 minutes.</div>` : ''}
          ${m.partnerOtpPending ? `
            <div class="form-group">
              <label class="form-label" for="partner-otp">Enter ${esc(this.partnerFirst)}'s code to confirm the move</label>
              <div class="phone-row">
                <input class="form-input kyc-otp" id="partner-otp" inputmode="numeric" maxlength="6" placeholder="6-digit code" autocomplete="one-time-code" />
                <button type="button" class="primary-pill-btn small" id="partner-otp-btn">Confirm</button>
              </div>
            </div>` : ''}
          ${m.relationship === 'moving' || m.relationship === 'swapped' ? '<div class="status-note">Your listing is hidden from Explore. Your account and chats stay.</div>' : ''}
          <div class="onb-error" role="alert" ${this.statusError ? '' : 'hidden'}>${esc(this.statusError)}</div>
        </div>
      </div>`;
    const $ = (s) => this.statusSheet.querySelector(s);
    $('#status-close').addEventListener('click', () => this.closeStatusSheet());
    this.statusSheet.addEventListener('click', (e) => { if (e.target === this.statusSheet) this.closeStatusSheet(); });
    this.statusSheet.querySelectorAll('[data-status]').forEach(btn => btn.addEventListener('click', () => this.setStatus(btn.dataset.status)));
    const otpBtn = $('#partner-otp-btn');
    if (otpBtn) otpBtn.addEventListener('click', () => this.confirmOtp($('#partner-otp').value));
  }

  async setStatus(status) {
    if (status === this.match.relationship) return;
    this.statusError = '';
    try {
      const data = await this.api('/status', { method: 'POST', body: JSON.stringify({ userId: this.userId, status }) });
      this.match = data.match;
      this.renderStatusSheet();
      await this.refresh();
    } catch (e) {
      this.statusError = e.message;
      this.renderStatusSheet();
    }
  }

  async confirmOtp(code) {
    this.statusError = '';
    try {
      const data = await this.api('/confirm', { method: 'POST', body: JSON.stringify({ userId: this.userId, code }) });
      this.match = data.match;
      this.renderStatusSheet();
      await this.refresh();
    } catch (e) {
      this.statusError = e.message;
      this.renderStatusSheet();
    }
  }
}
