// Swap subscription tiers (freemium). From the revenue model:
//  - Free users swap standard homes; premium, higher-rent homes need a subscription.
//  - Vacation Swap (short stays, India and abroad) is a fully premium feature.
// Prices are prototype placeholders and checkout is simulated.

import { getApiBase } from '../config/apiBase.js';

export const PREMIUM_RENT = 45000;

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    tagline: 'Start swapping',
    features: [
      `Homes up to ₹${PREMIUM_RENT.toLocaleString('en-IN')}/month`,
      'Unlimited swipes and matches',
      'Chat with the AI assistant and drafts',
      '1 Super Swap a day'
    ]
  },
  {
    id: 'plus',
    name: 'Swap Plus',
    price: 299,
    tagline: 'Premium homes',
    features: [
      `Unlock premium homes above ₹${PREMIUM_RENT.toLocaleString('en-IN')}/month`,
      'Your listing shown to premium swappers',
      '5 Super Swaps a day',
      'Everything in Free'
    ]
  },
  {
    id: 'elite',
    name: 'Swap Elite',
    price: 799,
    tagline: 'Premium homes and Vacation Swap',
    features: [
      'Vacation Swap: free short stays by swapping homes, in India and abroad (launching soon)',
      'Priority placement in every deck',
      'Unlimited Super Swaps',
      'Everything in Swap Plus'
    ]
  }
];

export const planName = (id) => (PLANS.find(p => p.id === id) || PLANS[0]).name;

export const isPremiumHome = (candidate) => Number(candidate?.userHas?.rent) >= PREMIUM_RENT;

export function canSeePremium(user) {
  return ['plus', 'elite'].includes(user?.plan);
}

export class SubscriptionSheet {
  /**
   * @param {object} db app database (db.currentUser.plan is updated)
   * @param {object} opts { reason: string shown on top, onChange(plan) }
   */
  constructor(db, { reason = '', onChange = () => {} } = {}) {
    this.db = db;
    this.reason = reason;
    this.onChange = onChange;
    this.selected = db.currentUser?.plan === 'free' || !db.currentUser?.plan ? 'plus' : db.currentUser.plan;
    this.step = 'choose';
    this.error = '';
    this.el = document.createElement('div');
    this.el.className = 'modal-backdrop';
    this.el.id = 'subscription-sheet';
  }

  show() {
    document.body.appendChild(this.el);
    this.render();
  }

  hide() {
    this.el.remove();
  }

  render() {
    const current = this.db.currentUser?.plan || 'free';
    const plan = PLANS.find(p => p.id === this.selected);
    this.el.innerHTML = `
      <div class="swap-dna-sheet sub-sheet" role="dialog" aria-labelledby="sub-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="sub-title">${this.step === 'done' ? 'You are all set' : 'Home-Swap-Home plans'}</div>
          <button class="chat-close-btn" id="sub-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          ${this.step === 'done' ? `
            <div class="kyc-done">
              <div class="kyc-done-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div class="kyc-done-title">You are on ${plan.name}</div>
              <p class="kyc-lead">${plan.id === 'free' ? 'You can upgrade any time from My Profile.' : 'Premium homes are now unlocked in Explore.'}</p>
            </div>` : `
            ${this.reason ? `<div class="sub-reason">${this.reason}</div>` : ''}
            <div class="plan-list" role="radiogroup">
              ${PLANS.map(p => `
                <button type="button" class="plan-card ${p.id === this.selected ? 'selected' : ''}" data-plan="${p.id}" role="radio" aria-checked="${p.id === this.selected}">
                  <div class="plan-head">
                    <span class="plan-name">${p.name}</span>
                    ${p.id === current ? '<span class="plan-current">Current plan</span>' : ''}
                  </div>
                  <div class="plan-price">${p.price ? `₹${p.price}<span>/month</span>` : '₹0'}</div>
                  <div class="plan-tagline">${p.tagline}</div>
                  <ul class="plan-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
                </button>`).join('')}
            </div>
            <div class="form-hint">Prototype pricing. No payment is taken in this demo.</div>
            <div class="onb-error" role="alert" ${this.error ? '' : 'hidden'}>${this.error}</div>`}
        </div>
        <div class="kyc-footer">
          ${this.step === 'done'
            ? '<button class="primary-pill-btn" id="sub-done">Done</button>'
            : `<button class="primary-pill-btn" id="sub-confirm" ${this.selected === current ? 'disabled' : ''}>${this.selected === current ? `You are on ${plan.name}` : plan.price ? `Subscribe to ${plan.name} · ₹${plan.price}/month` : 'Switch to Free'}</button>`}
        </div>
      </div>`;
    this.bind();
  }

  bind() {
    const $ = (s) => this.el.querySelector(s);
    $('#sub-close').addEventListener('click', () => this.hide());
    this.el.addEventListener('click', (e) => { if (e.target === this.el) this.hide(); });
    const done = $('#sub-done');
    if (done) done.addEventListener('click', () => this.hide());
    this.el.querySelectorAll('[data-plan]').forEach(btn => btn.addEventListener('click', () => {
      this.selected = btn.dataset.plan;
      this.render();
    }));
    const confirm = $('#sub-confirm');
    if (confirm) confirm.addEventListener('click', () => this.subscribe(confirm));
  }

  async subscribe(btn) {
    btn.disabled = true;
    btn.textContent = 'Processing...';
    try {
      const user = this.db.currentUser;
      if (user?.id) {
        const res = await fetch(`${getApiBase()}/api/users/${encodeURIComponent(user.id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan: this.selected })
        });
        if (!res.ok) throw new Error('Could not update your plan. Try again.');
      }
      user.plan = this.selected;
      this.step = 'done';
      this.render();
      this.onChange(this.selected);
    } catch (e) {
      this.error = e.message;
      this.render();
    }
  }
}
