// Dedicated AI chat: the swap assistant knows the user's home, requirements, best candidates
// and matches, and suggests decisions and people to pursue.

import { getApiBase } from '../config/apiBase.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STARTERS = [
  'Who should I swap with?',
  'Compare my top two matches',
  'What should I check before agreeing?'
];

export class AssistantChat {
  constructor(database) {
    this.db = database;
    this.db.assistantMessages = this.db.assistantMessages || [
      { role: 'assistant', text: `Hi ${(this.db.currentUser?.name || '').split(' ')[0] || 'there'}. I know your home, what you are looking for and your best matches. Ask me who to swap with, how two homes compare, or what to do next.` }
    ];
    this.el = document.createElement('div');
    this.el.className = 'modal-backdrop chat-backdrop';
    this.el.id = 'assistant-chat';
  }

  get messages() {
    return this.db.assistantMessages;
  }

  show() {
    document.body.appendChild(this.el);
    this.render();
  }

  hide() {
    this.el.remove();
  }

  render() {
    this.el.innerHTML = `
      <div class="chat-modal-window">
        <div class="chat-modal-header">
          <div class="chat-user-profile">
            <div class="chat-avatar assistant-avatar" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
            </div>
            <div>
              <div class="chat-name">Swap Assistant</div>
              <div class="chat-status-sub">AI · suggests people and next steps</div>
            </div>
          </div>
          <button class="chat-close-btn" id="assistant-close" aria-label="Close"></button>
        </div>
        <div class="chat-messages-feed" id="assistant-feed" aria-live="polite">
          ${this.messages.map(m => this.bubble(m)).join('')}
        </div>
        <div class="assistant-starters">
          ${STARTERS.map(s => `<button type="button" class="chat-ai-chip" data-starter="${esc(s)}">${esc(s)}</button>`).join('')}
        </div>
        <div class="chat-input-bar">
          <input type="text" class="chat-text-input" id="assistant-input" placeholder="Ask the swap assistant" enterkeyhint="send" autocomplete="off" />
          <button class="chat-send-btn" id="assistant-send" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>`;
    const $ = (s) => this.el.querySelector(s);
    $('#assistant-close').addEventListener('click', () => this.hide());
    const input = $('#assistant-input');
    const submit = () => {
      const t = input.value.trim();
      if (!t) return;
      input.value = '';
      this.ask(t);
    };
    $('#assistant-send').addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    this.el.querySelectorAll('[data-starter]').forEach(b => b.addEventListener('click', () => this.ask(b.dataset.starter)));
    this.scroll();
  }

  bubble(m) {
    return m.role === 'user'
      ? `<div class="chat-bubble-row sent"><div class="chat-msg-text">${esc(m.text)}</div></div>`
      : `<div class="chat-bubble-row ai"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">${esc(m.text)}</div></div>`;
  }

  scroll() {
    const f = this.el.querySelector('#assistant-feed');
    if (f) f.scrollTop = f.scrollHeight;
  }

  async ask(text) {
    this.messages.push({ role: 'user', text });
    const feed = this.el.querySelector('#assistant-feed');
    feed.insertAdjacentHTML('beforeend', this.bubble({ role: 'user', text }));
    feed.insertAdjacentHTML('beforeend', '<div class="chat-bubble-row ai pending"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">Thinking...</div></div>');
    this.scroll();
    let reply;
    try {
      const res = await fetch(`${getApiBase()}/api/ai/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: this.db.currentUser.id, messages: this.messages })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'The assistant could not answer');
      reply = data.text;
      this.messages.push({ role: 'assistant', text: reply });
    } catch (e) {
      reply = e.message;
    }
    const pend = feed.querySelector('.pending');
    if (pend) pend.remove();
    feed.insertAdjacentHTML('beforeend', this.bubble({ role: 'assistant', text: reply }));
    this.scroll();
  }
}
