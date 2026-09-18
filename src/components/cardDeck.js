// Tinder/Hinge Hybrid Gesture-Driven House Swap Card Deck

export class CardDeck {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.cards = [];
    this.currentIndex = 0;
    this.history = [];
    this.activePhotoIndices = {};

    // Callbacks
    this.onSwipeRight = options.onSwipeRight || (() => {});
    this.onSwipeLeft = options.onSwipeLeft || (() => {});
    this.onSwipeUp = options.onSwipeUp || (() => {});
    this.onWhyMatch = options.onWhyMatch || (() => {});
    this.onEmpty = options.onEmpty || (() => {});

    // Touch & Pointer gesture tracking state
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.activeCardEl = null;

    this.init();
  }

  init() {
    this.container.innerHTML = `
      <div class="card-stack" id="card-stack-inner"></div>
    `;
    this.stackEl = this.container.querySelector('#card-stack-inner');
  }

  setCards(cards) {
    this.cards = [...cards];
    this.currentIndex = 0;
    this.history = [];
    this.activePhotoIndices = {};
    this.render();
  }

  render() {
    this.stackEl.innerHTML = '';

    if (this.currentIndex >= this.cards.length) {
      this.renderEmptyState();
      this.onEmpty();
      return;
    }

    // Render top 3 cards
    const visibleCount = Math.min(3, this.cards.length - this.currentIndex);

    for (let i = visibleCount - 1; i >= 0; i--) {
      const cardIndex = this.currentIndex + i;
      const candidate = this.cards[cardIndex];
      const cardEl = this.createCardElement(candidate, i);
      this.stackEl.appendChild(cardEl);

      // Attach pointer gestures only to top card (i === 0)
      if (i === 0) {
        this.activeCardEl = cardEl;
        this.attachGestures(cardEl);
      }
    }
  }

  createCardElement(candidate, positionOffset) {
    const has = candidate.userHas;
    const match = candidate.matchResult;
    const tenant = candidate.tenant;
    const candId = candidate.id;

    if (!this.activePhotoIndices[candId]) {
      this.activePhotoIndices[candId] = 0;
    }
    const currentPhotoIdx = this.activePhotoIndices[candId];
    const photos = has.photos || [];
    const activePhoto = photos[currentPhotoIdx] || photos[0];

    const card = document.createElement('div');
    card.className = `swap-card card-pos-${positionOffset}`;
    card.dataset.candidateId = candId;

    // Requirements table rows HTML (Clean and highly legible)
    const reqTableRows = (match.fulfilledTicks || []).map(tick => `
      <div class="req-table-row">
        <span>${tick.label}</span>
        <span class="req-table-check">✓ Match</span>
      </div>
    `).join('');

    // Carousel indicator bars
    const indicatorsHtml = photos.map((_, idx) => `
      <div class="carousel-indicator-bar ${idx === currentPhotoIdx ? 'active' : ''}"></div>
    `).join('');

    // Furniture list
    const furnitureHtml = (has.furnitureAvailable || []).map(item => `
      <span class="furniture-pill">🛋️ ${item}</span>
    `).join('');

    card.innerHTML = `
      <!-- Stamps -->
      <div class="stamp stamp-like">SWAP LIKE</div>
      <div class="stamp stamp-nope">PASS</div>
      <div class="stamp stamp-super">SUPER SWAP</div>

      <!-- Hero Photo & Carousel -->
      <div class="card-media">
        <div class="carousel-indicators">${indicatorsHtml}</div>
        
        <div class="verified-stamp-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          NoBroker Swap Verified
        </div>

        <img src="${activePhoto}" alt="${has.title}" class="card-img" id="img-${candId}" loading="lazy"/>
        <div class="card-gradient-overlay"></div>

        <!-- Touch left/right to browse photos without card drag -->
        <div class="carousel-touch-left" data-action="prev-photo"></div>
        <div class="carousel-touch-right" data-action="next-photo"></div>

        <div class="card-media-bottom-info">
          <div class="ml-bilateral-pill" data-action="why-match" title="Click for ML compatibility breakdown">
            <div class="ml-pulse-dot"></div>
            <span>${match.bilateralScore}% Bilateral Match</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <div class="photo-counter-pill">${currentPhotoIdx + 1}/${photos.length}</div>
        </div>
      </div>

      <!-- Overlaid Floating Like & Pass Buttons (Hinge Style) -->
      ${positionOffset === 0 ? `
        <div class="floating-card-actions">
          <button class="floating-pass-btn" data-action="card-pass" title="Pass (Swipe Left)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <button class="floating-like-btn" data-action="card-like" title="Swap Like (Swipe Right)">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      ` : ''}

      <!-- Scrollable Hinge-Style Detailed Body -->
      <div class="card-details">
        
        <!-- Price & Locality Header -->
        <div class="card-price-header">
          <div>
            <span class="card-rent">₹${has.rent.toLocaleString('en-IN')}</span>
            <span class="card-rent-period"> /month</span>
          </div>
          <span class="rent-delta-badge favorable">Rent Parity Match</span>
        </div>

        <div class="card-title-row">
          <div class="card-property-title">${has.title}</div>
          <div class="card-location-sub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${has.locality}, ${has.city} ⇄ Bangalore (Koramangala)
          </div>
        </div>

        <!-- Hinge Section 1: The House Vibe & Rules -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            The House Vibe & Rules
          </div>
          <div style="font-size:13px; color:#334155; line-height:1.5;">
            <strong>Landlord Stance:</strong> ${has.vibe.landlordVibe}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🐕 ${has.vibe.petFriendly ? 'Pet Friendly (Dogs OK)' : 'No Pets'}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🥗 ${has.vibe.foodPreference}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🚗 ${has.vibe.parking}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">⚡ 100% DG Power Backup</span>
          </div>
        </div>

        <!-- Hinge Section 2: Requirements Matched (Form List) -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Your Requirements Matched (${match.fulfilledTicks.length})
          </div>
          <div class="req-table-list">
            ${reqTableRows}
          </div>
        </div>

        <!-- Hinge Section 3: Furniture Swap Opportunity -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
            Furniture Included for Swap
          </div>
          <div style="font-size:12px; color:#64748b;">
            Swapping these heavy items eliminates ₹18,000+ in cross-city moving logistics:
          </div>
          <div class="furniture-pill-list">
            ${furnitureHtml}
          </div>
        </div>

        <!-- Hinge Section 4: The Current Tenant -->
        <div class="tenant-bio-card">
          <img src="${tenant.avatar}" alt="${tenant.name}" class="tenant-avatar" />
          <div class="tenant-info">
            <div class="tenant-name-row">
              <span class="tenant-name">${tenant.name}</span>
              <span class="tenant-relocation-badge">• Moving Nov 1st</span>
            </div>
            <div class="tenant-role">${tenant.role} (${tenant.company})</div>
            <div style="font-size:12px; color:#475569; margin-top:4px; font-style:italic;">
              "${tenant.relocationReason}"
            </div>
          </div>
        </div>

        <!-- Hinge Section 5: Society Amenities -->
        <div class="hinge-section">
          <div class="hinge-section-title">Society Perks & Security</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${(has.amenities || []).map(a => `<span class="furniture-pill" style="background:#f8fafc; border-color:#e2e8f0; color:#475569;">🏢 ${a}</span>`).join('')}
          </div>
        </div>

      </div>
    `;

    // Click handler for photo carousel, why-match, and floating actions
    card.addEventListener('click', (e) => {
      const prevBtn = e.target.closest('[data-action="prev-photo"]');
      const nextBtn = e.target.closest('[data-action="next-photo"]');
      const whyBtn = e.target.closest('[data-action="why-match"]');
      const likeBtn = e.target.closest('[data-action="card-like"]');
      const passBtn = e.target.closest('[data-action="card-pass"]');

      if (likeBtn) {
        e.stopPropagation();
        this.triggerLike();
        return;
      }

      if (passBtn) {
        e.stopPropagation();
        this.triggerPass();
        return;
      }

      if (whyBtn) {
        e.stopPropagation();
        this.onWhyMatch(candidate);
        return;
      }

      if (prevBtn || nextBtn) {
        e.stopPropagation();
        const dir = nextBtn ? 1 : -1;
        this.changePhoto(candId, dir, photos.length);
      }
    });

    return card;
  }

  changePhoto(candId, direction, totalPhotos) {
    let cur = this.activePhotoIndices[candId] || 0;
    cur = (cur + direction + totalPhotos) % totalPhotos;
    this.activePhotoIndices[candId] = cur;

    const candidate = this.cards.find(c => c.id === candId);
    if (!candidate) return;

    const imgEl = this.stackEl.querySelector(`#img-${candId}`);
    if (imgEl && candidate.userHas.photos[cur]) {
      imgEl.src = candidate.userHas.photos[cur];
    }

    // Update indicator bars
    const cardEl = this.stackEl.querySelector(`[data-candidate-id="${candId}"]`);
    if (cardEl) {
      const bars = cardEl.querySelectorAll('.carousel-indicator-bar');
      bars.forEach((bar, idx) => {
        bar.classList.toggle('active', idx === cur);
      });
      const counter = cardEl.querySelector('.photo-counter-pill');
      if (counter) counter.textContent = `${cur + 1}/${totalPhotos}`;
    }
  }

  attachGestures(cardEl) {
    const stampLike = cardEl.querySelector('.stamp-like');
    const stampNope = cardEl.querySelector('.stamp-nope');
    const stampSuper = cardEl.querySelector('.stamp-super');

    const onPointerDown = (e) => {
      // Don't drag if clicking buttons or scrollable details
      if (e.target.closest('[data-action="prev-photo"]') || 
          e.target.closest('[data-action="next-photo"]') ||
          e.target.closest('[data-action="why-match"]') ||
          e.target.closest('[data-action="card-like"]') ||
          e.target.closest('[data-action="card-pass"]')) {
        return;
      }

      // If user is scrolling the card details, don't hijack vertical scroll unless horizontal drag dominates
      this.isDragging = true;
      this.startX = e.clientX || e.touches?.[0]?.clientX;
      this.startY = e.clientY || e.touches?.[0]?.clientY;
      cardEl.style.transition = 'none';

      window.addEventListener('pointermove', onPointerMove, { passive: false });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    };

    const onPointerMove = (e) => {
      if (!this.isDragging) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      this.currentX = clientX - this.startX;
      this.currentY = clientY - this.startY;

      // Rotate with horizontal movement
      const rotate = this.currentX * 0.07;
      cardEl.style.transform = `translate3d(${this.currentX}px, ${this.currentY * 0.4}px, 0) rotate(${rotate}deg)`;

      // Stamp Opacity
      if (this.currentX > 0) {
        const op = Math.min(1, Math.max(0, this.currentX / 110));
        stampLike.style.opacity = op;
        stampNope.style.opacity = 0;
        stampSuper.style.opacity = 0;
      } else {
        const op = Math.min(1, Math.max(0, -this.currentX / 110));
        stampNope.style.opacity = op;
        stampLike.style.opacity = 0;
        stampSuper.style.opacity = 0;
      }
    };

    const onPointerUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      cardEl.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease';

      // Evaluate swipe thresholds
      if (this.currentX > 110) {
        this.triggerLike();
      } else if (this.currentX < -110) {
        this.triggerPass();
      } else {
        cardEl.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
        stampLike.style.opacity = 0;
        stampNope.style.opacity = 0;
        stampSuper.style.opacity = 0;
      }

      this.currentX = 0;
      this.currentY = 0;
    };

    cardEl.addEventListener('pointerdown', onPointerDown);
  }

  triggerLike() {
    if (!this.activeCardEl || this.currentIndex >= this.cards.length) return;
    const candidate = this.cards[this.currentIndex];
    this.history.push({ index: this.currentIndex, action: 'like' });

    this.activeCardEl.classList.add('fly-right');
    setTimeout(() => {
      this.currentIndex++;
      this.render();
      this.onSwipeRight(candidate);
    }, 280);
  }

  triggerPass() {
    if (!this.activeCardEl || this.currentIndex >= this.cards.length) return;
    const candidate = this.cards[this.currentIndex];
    this.history.push({ index: this.currentIndex, action: 'pass' });

    this.activeCardEl.classList.add('fly-left');
    setTimeout(() => {
      this.currentIndex++;
      this.render();
      this.onSwipeLeft(candidate);
    }, 280);
  }

  triggerSuperSwap() {
    if (!this.activeCardEl || this.currentIndex >= this.cards.length) return;
    const candidate = this.cards[this.currentIndex];
    this.history.push({ index: this.currentIndex, action: 'super' });

    this.activeCardEl.classList.add('fly-up');
    setTimeout(() => {
      this.currentIndex++;
      this.render();
      this.onSwipeUp(candidate);
    }, 280);
  }

  undo() {
    if (this.history.length === 0 || this.currentIndex <= 0) return;
    this.history.pop();
    this.currentIndex--;
    this.render();
  }

  renderEmptyState() {
    this.stackEl.innerHTML = `
      <div class="empty-deck-state">
        <div class="empty-deck-icon">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <div class="empty-deck-title">You've Seen All Pune Matches</div>
        <div class="empty-deck-desc">
          You've reviewed all available bilateral swap properties in Pune matching your preferences. You can adjust your criteria or reload the deck.
        </div>
        <button class="empty-refresh-btn" id="deck-reload-btn">
          Reload Pune Candidates 🔄
        </button>
      </div>
    `;

    const reloadBtn = this.stackEl.querySelector('#deck-reload-btn');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => {
        this.currentIndex = 0;
        this.render();
      });
    }
  }
}
