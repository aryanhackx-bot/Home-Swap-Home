// Mutual Match Celebration Modal ("It's a Swap Match! ")

import confetti from 'canvas-confetti';

export class MatchCelebrationModal {
  constructor(database, candidate, onStartChat) {
    this.db = database;
    this.candidate = candidate;
    this.onStartChat = onStartChat;

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'modal-backdrop';
    this.containerEl.id = 'match-modal-root';
  }

  show() {
    document.body.appendChild(this.containerEl);
    this.render();
    this.fireConfetti();
  }

  hide() {
    if (this.containerEl.parentNode) {
      this.containerEl.parentNode.removeChild(this.containerEl);
    }
  }

  fireConfetti() {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fd3752', '#009587', '#3b82f6', '#ffb300']
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#fd3752', '#009587']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#3b82f6', '#ffb300']
        });
      }, 250);
    } catch (e) {
      // Fallback
    }
  }

  render() {
    const user = this.db.currentUser;
    const userHas = user.userHas;
    const candHas = this.candidate.userHas;
    const tenant = this.candidate.tenant;
    const match = this.candidate.matchResult;

    this.containerEl.innerHTML = `
      <div class="match-modal-card">
        <div class="match-header-tag">Mutual Relocation Match</div>
        <div class="match-title">It's a Swap Match! </div>
        <div class="match-subtitle">
          You and <strong>${tenant.name}</strong> both liked each other's homes! Both properties are verified with zero landlord vacancy liability.
        </div>

        <!-- Dual Colliding House Cards -->
        <div class="match-cards-collision">
          <!-- Left: User's Flat -->
          <div class="mini-property-card left-card">
            <img src="${((userHas.photos || [])[0] || {}).url || (userHas.photos || [])[0] || candHas.photos[0]}" alt="Your home" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">Your Flat</div>
              <div class="mini-card-loc">${userHas.locality || ''}${userHas.city ? `, ${userHas.city}` : ''}</div>
              <div class="mini-card-rent">₹${(Number(userHas.rent) || 0).toLocaleString('en-IN')}</div>
            </div>
          </div>

          <!-- Center: Swap Exchange Circle -->
          <div class="swap-arrows-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/></svg>
          </div>

          <!-- Right: Candidate's Flat -->
          <div class="mini-property-card right-card">
            <img src="${candHas.photos[0]}" alt="${candHas.title}" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">${tenant.name.split(' ')[0]}'s Flat</div>
              <div class="mini-card-loc">${candHas.locality}, ${candHas.city}</div>
              <div class="mini-card-rent">₹${candHas.rent.toLocaleString('en-IN')}</div>
            </div>
          </div>
        </div>

        <div class="match-score-tag">
           ${(match.requirements || []).filter(r => r.met).length} of ${(match.requirements || []).length} of your requirements met${Number(userHas.rent) ? ` • Rent difference ₹${candHas.rent - userHas.rent > 0 ? '+' : ''}${(candHas.rent - userHas.rent).toLocaleString('en-IN')}` : ''}
        </div>

        <div class="match-actions-col">
          <button class="match-chat-btn" id="start-chat-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Start Swap Discussion 
          </button>
          <button class="match-dismiss-btn" id="keep-swapping-btn">
            Keep Swapping Houses
          </button>
        </div>
      </div>
    `;

    const chatBtn = this.containerEl.querySelector('#start-chat-btn');
    const dismissBtn = this.containerEl.querySelector('#keep-swapping-btn');

    if (chatBtn) {
      chatBtn.addEventListener('click', () => {
        this.hide();
        this.onStartChat(this.candidate);
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => this.hide());
    }
  }
}
