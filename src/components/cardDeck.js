// Gesture-driven house swap card deck.
// Each card scrolls as one piece (photos on top, then the owner's chosen section order).
// Swipe right = like, left = pass. Vertical drags scroll the card. Undo and Super Swap live above the deck.

import { renderRequirementsList } from './requirementsList.js';
import { normalizeSectionOrder, formatDate } from '../engine/listingRules.js';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const INFO_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="7.5" x2="12.01" y2="7.5"/></svg>';

export function swapRoleLabel(role) {
  return role === 'owner' ? 'Owner looking for a swap' : 'Tenant looking for a swap';
}

export class CardDeck {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.cards = [];
    this.currentIndex = 0;
    this.history = [];
    this.activePhotoIndices = {};

    this.onSwipeRight = options.onSwipeRight || (() => {});
    this.onSwipeLeft = options.onSwipeLeft || (() => {});
    this.onSwipeUp = options.onSwipeUp || (() => {});
    this.onEmpty = options.onEmpty || (() => {});
    this.onScrollDirection = options.onScrollDirection || (() => {});
    this.onHistoryChange = options.onHistoryChange || (() => {});
    this.renderEmpty = options.renderEmpty || null;
    // Freemium: premium homes are shown locked to free users
    this.isLocked = options.isLocked || (() => false);
    this.onLocked = options.onLocked || (() => {});

    this.isDragging = false;
    this.activeCardEl = null;
    this.closeInfo = null;

    this.container.innerHTML = '<div class="card-stack" id="card-stack-inner"></div>';
    this.stackEl = this.container.querySelector('#card-stack-inner');
  }

  setCards(cards) {
    this.cards = [...cards];
    this.currentIndex = 0;
    this.history = [];
    this.activePhotoIndices = {};
    this.render();
  }

  /**
   * Merge a fresh candidate list into a deck that is already in use, without disturbing the
   * card the user is looking at. Cards already swiped stay behind; new homes join the queue in
   * rank order; homes that are no longer available disappear.
   * Returns how many cards were added.
   */
  syncCards(list) {
    const seen = this.cards.slice(0, this.currentIndex);
    const current = this.cards[this.currentIndex];
    const before = new Set(this.cards.map(c => c.id));
    const upcoming = list.filter(c => !seen.some(x => x.id === c.id));
    // Keep the card on screen first as long as it is still available
    const keepTop = current && upcoming.find(c => c.id === current.id);
    const ordered = keepTop ? [keepTop, ...upcoming.filter(c => c.id !== current.id)] : upcoming;
    const wasEmpty = this.currentIndex >= this.cards.length;
    const oldTopId = current && current.id;
    const oldNextId = this.cards[this.currentIndex + 1] && this.cards[this.currentIndex + 1].id;
    this.cards = [...seen, ...ordered];
    const added = ordered.filter(c => !before.has(c.id)).length;

    const top = this.cards[this.currentIndex];
    const next = this.cards[this.currentIndex + 1];
    const changed = wasEmpty || (top && top.id) !== oldTopId || (next && next.id) !== oldNextId;
    // Redraw only when something visible changed, and never in the middle of a swipe
    if (changed && !this.isDragging) this.render();
    return added;
  }

  get canUndo() {
    return this.history.length > 0;
  }

  render() {
    if (this.closeInfo) this.closeInfo();
    this.stackEl.innerHTML = '';
    this.onHistoryChange(this.canUndo);
    this.onScrollDirection('up');

    if (this.currentIndex >= this.cards.length) {
      if (this.renderEmpty) this.renderEmpty(this.stackEl);
      else this.stackEl.innerHTML = '<div class="empty-deck-state"><div class="empty-deck-title">You have seen every match</div></div>';
      this.onEmpty();
      return;
    }

    const visibleCount = Math.min(2, this.cards.length - this.currentIndex);
    for (let i = visibleCount - 1; i >= 0; i--) {
      const cardEl = this.createCardElement(this.cards[this.currentIndex + i], i);
      this.stackEl.appendChild(cardEl);
      if (i === 0) {
        this.activeCardEl = cardEl;
        this.attachGestures(cardEl);
      }
    }
  }

  sectionHtml(key, candidate) {
    const has = candidate.userHas;
    const tenant = candidate.tenant || {};
    const vibe = has.vibe || {};
    switch (key) {
      case 'about':
        return has.description ? `
          <section class="hinge-section">
            <div class="hinge-section-title">About the home</div>
            <p class="card-paragraph">${esc(has.description)}</p>
          </section>` : '';
      case 'vibe': {
        const pills = [
          vibe.petFriendly === undefined ? null : (vibe.petFriendly ? 'Pets allowed' : 'No pets'),
          vibe.foodPreference, vibe.parking, vibe.noiseLevel, vibe.alcoholPolicy ? `Alcohol: ${vibe.alcoholPolicy}` : null
        ].filter(Boolean);
        if (!pills.length && !vibe.landlordVibe) return '';
        return `
          <section class="hinge-section">
            <div class="hinge-section-title">House rules & vibe</div>
            ${vibe.landlordVibe ? `<p class="card-paragraph"><strong>Landlord:</strong> ${esc(vibe.landlordVibe)}</p>` : ''}
            <div class="pill-row">${pills.map(p => `<span class="info-pill">${esc(p)}</span>`).join('')}</div>
          </section>`;
      }
      case 'furniture':
        return (has.furnitureAvailable || []).length ? `
          <section class="hinge-section">
            <div class="hinge-section-title">Furniture included for swap</div>
            <p class="card-paragraph muted">Swapping heavy items saves both of you inter-city moving costs.</p>
            <div class="pill-row">${has.furnitureAvailable.map(f => `<span class="info-pill">${esc(f)}</span>`).join('')}</div>
          </section>` : '';
      case 'person':
        return `
          <section class="tenant-bio-card">
            ${tenant.avatar ? `<img src="${esc(tenant.avatar)}" alt="" class="tenant-avatar" />` : `<div class="tenant-avatar initials">${esc((tenant.name || '?').slice(0, 1))}</div>`}
            <div class="tenant-info">
              <div class="tenant-name">${esc(tenant.name || 'Swapper')}</div>
              <div class="swap-role-badge ${tenant.swapRole === 'owner' ? 'owner' : ''}">${swapRoleLabel(tenant.swapRole)}</div>
              ${tenant.role ? `<div class="tenant-role">${esc(tenant.role)}</div>` : ''}
              ${tenant.relocationReason ? `<div class="tenant-reason">${esc(tenant.relocationReason)}${has.availableFrom ? `, moving ${esc(formatDate(has.availableFrom))}` : ''}</div>` : ''}
            </div>
          </section>`;
      case 'amenities':
        return (has.amenities || []).length ? `
          <section class="hinge-section">
            <div class="hinge-section-title">Society amenities</div>
            <div class="pill-row">${has.amenities.map(a => `<span class="info-pill">${esc(a)}</span>`).join('')}</div>
          </section>` : '';
      default:
        return '';
    }
  }

  createCardElement(candidate, positionOffset) {
    const has = candidate.userHas;
    const match = candidate.matchResult;
    const candId = candidate.id;
    const verified = !!Number(has.verified);

    const photoIdx = this.activePhotoIndices[candId] || 0;
    const photos = has.photos || [];
    const requirements = match.requirements || [];
    const rentReq = requirements.find(r => r.key === 'rent');
    const firstName = (candidate.tenant?.name || 'This swapper').split(' ')[0];
    const locked = this.isLocked(candidate);

    const card = document.createElement('div');
    card.className = `swap-card card-pos-${positionOffset}${locked ? ' is-locked' : ''}`;
    card.dataset.candidateId = candId;

    card.innerHTML = `
      <div class="stamp stamp-like">SWAP</div>
      <div class="stamp stamp-nope">PASS</div>
      <div class="stamp stamp-super">SUPER SWAP</div>

      <div class="card-scroll">
        <div class="card-media">
          <div class="carousel-indicators">${photos.map((_, i) => `<div class="carousel-indicator-bar ${i === photoIdx ? 'active' : ''}"></div>`).join('')}</div>
          <img src="${esc(photos[photoIdx] || photos[0] || '')}" alt="${esc(has.title)}" class="card-img" draggable="false" />
          <div class="card-gradient-overlay"></div>
          <div class="carousel-touch-left" data-action="prev-photo"></div>
          <div class="carousel-touch-right" data-action="next-photo"></div>
          ${locked ? `
          <div class="card-lock-overlay">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            <div class="card-lock-title">Premium home</div>
            <div class="card-lock-text">Photos, rent and details unlock with Swap Plus.</div>
            <button type="button" class="primary-pill-btn small" data-action="unlock">See plans</button>
          </div>` : ''}
          <button type="button" class="card-info-btn ${verified ? 'is-verified' : ''}" data-action="info"
            aria-label="${verified ? 'Home-Swap-Home verified. Why this match' : 'Not yet verified. Why this match'}" aria-expanded="false">${INFO_ICON}</button>
        </div>

        <div class="card-details">
          <div class="card-price-header">
            <div>
              ${locked ? '<span class="card-rent">Premium</span><span class="card-rent-period"> rent hidden</span>' : `<span class="card-rent">₹${Number(has.rent).toLocaleString('en-IN')}</span>
              <span class="card-rent-period">/month</span>`}
            </div>
            ${rentReq && !locked ? `<span class="rent-delta-badge ${rentReq.met ? 'favorable' : 'over'}">${rentReq.met ? 'Within budget' : 'Over budget'}</span>` : ''}
          </div>
          <div class="card-title-row">
            <div class="card-property-title">${esc(has.title)}</div>
            <div class="card-location-sub">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${esc(has.locality)}, ${esc(has.city)}${match.distanceKm != null ? ` · ${match.distanceKm < 10 ? match.distanceKm.toFixed(1) : Math.round(match.distanceKm)} km from your pin` : ''}
            </div>
            <div class="card-facts">${[has.bhk, has.furnishing, has.sqft ? `${has.sqft} sq.ft` : null].filter(Boolean).map(esc).join(' · ')}</div>
          </div>

          ${requirements.length ? `
          <section class="hinge-section">
            <div class="hinge-section-title">Your requirements</div>
            ${renderRequirementsList(requirements)}
          </section>` : ''}

          ${locked ? '' : normalizeSectionOrder(has.sectionOrder).map(key => this.sectionHtml(key, candidate)).join('')}
        </div>
      </div>

      <div class="card-info-pop" role="dialog" aria-label="Match details" hidden>
        <div class="info-pop-status ${verified ? 'is-verified' : ''}">
          ${verified ? 'Home-Swap-Home verified: ID, property papers and video tour checked.' : 'Not verified by Home-Swap-Home yet. Ask for documents before you commit.'}
        </div>
        <p class="info-pop-why">${esc(match.whyMatch)}</p>
        <div class="info-pop-label">What ${esc(firstName)} needs from your home</div>
        ${renderRequirementsList(match.theirRequirements || [], `${esc(firstName)} has not listed requirements yet.`)}
      </div>
    `;

    card.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]')?.dataset.action;
      if (action === 'unlock') {
        e.stopPropagation();
        this.onLocked(candidate);
      } else if (action === 'info') {
        e.stopPropagation();
        this.toggleInfo(card);
      } else if (action === 'prev-photo' || action === 'next-photo') {
        e.stopPropagation();
        this.changePhoto(card, candidate, action === 'next-photo' ? 1 : -1);
      }
    });

    // Hide the nav while reading down the card, bring it back when scrolling up
    const scroller = card.querySelector('.card-scroll');
    let lastTop = 0;
    scroller.addEventListener('scroll', () => {
      const top = scroller.scrollTop;
      if (Math.abs(top - lastTop) < 6) return;
      this.onScrollDirection(top > lastTop && top > 40 ? 'down' : 'up');
      lastTop = top;
    }, { passive: true });

    return card;
  }

  toggleInfo(card) {
    const pop = card.querySelector('.card-info-pop');
    const btn = card.querySelector('.card-info-btn');
    if (!pop.hidden) {
      if (this.closeInfo) this.closeInfo();
      return;
    }
    pop.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    const outside = (e) => {
      if (!pop.contains(e.target) && !btn.contains(e.target)) close();
    };
    const close = () => {
      pop.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', outside, true);
      this.closeInfo = null;
    };
    // Any tap outside the box closes it
    document.addEventListener('pointerdown', outside, true);
    this.closeInfo = close;
  }

  changePhoto(card, candidate, dir) {
    const photos = candidate.userHas.photos || [];
    if (photos.length < 2) return;
    const cur = ((this.activePhotoIndices[candidate.id] || 0) + dir + photos.length) % photos.length;
    this.activePhotoIndices[candidate.id] = cur;
    card.querySelector('.card-img').src = photos[cur];
    card.querySelectorAll('.carousel-indicator-bar').forEach((bar, i) => bar.classList.toggle('active', i === cur));
  }

  attachGestures(cardEl) {
    const stampLike = cardEl.querySelector('.stamp-like');
    const stampNope = cardEl.querySelector('.stamp-nope');
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let captured = false;

    const onPointerMove = (e) => {
      if (!this.isDragging) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;

      // Capture once the pointer really moves, so taps keep their normal click target
      if (!captured && Math.hypot(dx, dy) > 8) {
        captured = true;
        try { cardEl.setPointerCapture(e.pointerId); } catch { /* unsupported */ }
      }
      if (e.cancelable) e.preventDefault();

      cardEl.style.transform = `translate3d(${dx}px, ${dy * 0.15}px, 0) rotate(${dx * 0.06}deg)`;
      stampLike.style.opacity = dx > 0 ? Math.min(1, dx / 90) : 0;
      stampNope.style.opacity = dx < 0 ? Math.min(1, -dx / 90) : 0;
    };

    const onPointerUp = (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      try { cardEl.releasePointerCapture(e.pointerId); } catch { /* not captured */ }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      cardEl.style.transition = 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease';

      const cancelled = e.type === 'pointercancel';
      const lockedCard = this.isLocked(this.cards[this.currentIndex]);
      if (!cancelled && dx > 80 && lockedCard) {
        // Liking a premium home needs a plan: spring back and show the plans
        cardEl.style.transform = '';
        stampLike.style.opacity = 0;
        this.onLocked(this.cards[this.currentIndex]);
      } else if (!cancelled && dx > 80) this.fly('right');
      else if (!cancelled && dx < -80) this.fly('left');
      else {
        cardEl.style.transform = '';
        stampLike.style.opacity = 0;
        stampNope.style.opacity = 0;
      }
    };

    cardEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, input, select, a, .card-info-pop')) return;
      if (e.button !== undefined && e.button !== 0) return;
      this.isDragging = true;
      captured = false;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      dy = 0;
      cardEl.style.transition = 'none';
      window.addEventListener('pointermove', onPointerMove, { passive: false });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    });
  }

  fly(direction) {
    if (!this.activeCardEl || this.currentIndex >= this.cards.length) return;
    const candidate = this.cards[this.currentIndex];
    if (direction !== 'left' && this.isLocked(candidate)) {
      this.onLocked(candidate);
      return;
    }
    const action = { right: 'like', left: 'pass', up: 'super' }[direction];
    this.history.push({ index: this.currentIndex, action, id: candidate.id });
    if (direction === 'up') this.activeCardEl.querySelector('.stamp-super').style.opacity = 1;
    this.activeCardEl.classList.add(`fly-${direction}`);
    setTimeout(() => {
      this.currentIndex++;
      this.render();
      if (direction === 'right') this.onSwipeRight(candidate);
      else if (direction === 'left') this.onSwipeLeft(candidate);
      else this.onSwipeUp(candidate);
    }, 280);
  }

  triggerLike() { this.fly('right'); }
  triggerPass() { this.fly('left'); }
  triggerSuperSwap() { this.fly('up'); }

  /**
   * Brings back the last swiped card. Returns the undone history entry, or null.
   */
  undo() {
    if (this.history.length === 0) return null;
    const last = this.history.pop();
    this.currentIndex = last.index;
    this.render();
    return last;
  }
}
