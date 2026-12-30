// Matches tab: the Swap Assistant pinned on top, then mutual matches from the backend

import { getApiBase } from '../config/apiBase.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STATUS_LABEL = { deciding: 'Deciding', moving: 'Moving', swapped: 'Swapped' };

export async function fetchMatches(userId) {
  const res = await fetch(`${getApiBase()}/api/matches?userId=${encodeURIComponent(userId)}`);
  const data = await res.json();
  return data.success ? data.matches : [];
}

export class ChatListView {
  constructor(database, { onOpenMatch, onOpenAssistant }) {
    this.db = database;
    this.onOpenMatch = onOpenMatch;
    this.onOpenAssistant = onOpenAssistant;
  }

  async renderTo(parent) {
    parent.innerHTML = '<div class="chat-list-view"><h2 class="chat-list-title">Matches</h2><div class="form-hint">Loading...</div></div>';
    let matches = [];
    try {
      matches = await fetchMatches(this.db.currentUser.id);
    } catch {
      // Show the assistant even when matches cannot load
    }
    this.db.matches = matches;
    parent.innerHTML = `
      <div class="chat-list-view">
        <h2 class="chat-list-title">Matches</h2>
        <ul class="chat-list">
          <li>
            <button class="chat-list-item assistant-row" id="open-assistant">
              <div class="chat-list-avatar assistant-avatar" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
              </div>
              <span class="chat-list-text">
                <span class="chat-list-name">Swap Assistant</span>
                <span class="chat-list-last">Ask who to swap with and what to do next</span>
              </span>
            </button>
          </li>
          ${matches.map(m => `
            <li>
              <button class="chat-list-item" data-match-id="${esc(m.id)}">
                ${m.partner.avatar ? `<img src="${esc(m.partner.avatar)}" alt="" class="chat-list-avatar" />` : `<div class="chat-list-avatar initials">${esc((m.partner.name || '?').slice(0, 1))}</div>`}
                <span class="chat-list-text">
                  <span class="chat-list-name">${esc(m.partner.name)} <span class="chat-status-chip ${m.relationship}">${STATUS_LABEL[m.relationship] || 'Deciding'}</span></span>
                  <span class="chat-list-home">${esc(m.partnerProperty?.locality || '')}${m.partnerProperty ? `, ${esc(m.partnerProperty.city)}` : ''}</span>
                  <span class="chat-list-last">${esc(m.lastMessage ? (m.lastMessage.fromMe ? `You: ${m.lastMessage.text}` : m.lastMessage.text) : 'Say hello')}</span>
                </span>
                <span class="chat-list-time">${esc(m.lastMessage?.time || '')}</span>
              </button>
            </li>`).join('')}
        </ul>
        ${matches.length === 0 ? '<div class="chat-list-empty">No matches yet. Swipe right on homes you like; when they like yours too, you can chat here.</div>' : ''}
      </div>`;
    parent.querySelector('#open-assistant').addEventListener('click', () => this.onOpenAssistant());
    parent.querySelectorAll('[data-match-id]').forEach(btn => btn.addEventListener('click', () => {
      const match = matches.find(m => m.id === btn.dataset.matchId);
      if (match) this.onOpenMatch(match);
    }));
  }
}
