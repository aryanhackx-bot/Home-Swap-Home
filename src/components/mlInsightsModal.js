// Match explainability sheet: plain-language reason plus requirement ticks (no scores shown)
import { renderRequirementsList } from './requirementsList.js';

export class MlInsightsModal {
  constructor(database, candidate) {
    this.db = database;
    this.candidate = candidate;

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'modal-backdrop';
    this.containerEl.id = 'ml-insights-modal';
  }

  show() {
    document.body.appendChild(this.containerEl);
    this.render();
  }

  hide() {
    if (this.containerEl.parentNode) {
      this.containerEl.parentNode.removeChild(this.containerEl);
    }
  }

  render() {
    const match = this.candidate.matchResult;
    const candHas = this.candidate.userHas;
    const vibe = candHas.vibe || {};
    const firstName = (this.candidate.tenant?.name || 'This tenant').split(' ')[0];

    this.containerEl.innerHTML = `
      <div class="swap-dna-sheet">
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--hsh-teal)" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            Why this match
          </div>
          <button class="chat-close-btn" id="ml-close-btn" aria-label="Close"></button>
        </div>

        <div class="swap-dna-body">
          <div style="font-size:13px; color:#334155; line-height:1.5; background:#f0fdfa; padding:12px 14px; border-radius:12px; border:1px solid #ccfbf1;">
            ${match.whyMatch}
          </div>

          <div class="dna-criteria-group">
            <div class="dna-group-title">Your requirements in ${candHas.locality}</div>
            ${renderRequirementsList(match.requirements)}
          </div>

          <div class="dna-criteria-group">
            <div class="dna-group-title">What ${firstName} needs from your home</div>
            ${renderRequirementsList(match.theirRequirements, `${firstName} has not listed requirements yet.`)}
          </div>

          <div class="dna-criteria-group">
            <div class="dna-group-title">Society & landlord</div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:12px; font-size:12px; color:#475569; display:flex; flex-direction:column; gap:6px;">
              ${vibe.landlordVibe ? `<div><strong>Landlord:</strong> ${vibe.landlordVibe}</div>` : ''}
              <div><strong>Pets:</strong> ${vibe.petFriendly ? 'Allowed' : 'Not allowed'}</div>
              ${vibe.parking ? `<div><strong>Parking:</strong> ${vibe.parking}</div>` : ''}
              ${(candHas.amenities || []).length ? `<div><strong>Amenities:</strong> ${candHas.amenities.join(', ')}</div>` : ''}
            </div>
          </div>
        </div>

        <div style="padding:14px 20px; border-top:1px solid var(--hsh-border-light);">
          <button class="match-chat-btn" id="ml-okay-btn" style="width:100%;">
            Close
          </button>
        </div>
      </div>
    `;

    const closeBtn = this.containerEl.querySelector('#ml-close-btn');
    const okBtn = this.containerEl.querySelector('#ml-okay-btn');

    if (closeBtn) closeBtn.addEventListener('click', () => this.hide());
    if (okBtn) okBtn.addEventListener('click', () => this.hide());
  }
}
