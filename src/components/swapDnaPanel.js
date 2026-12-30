// Editable "Swap DNA" Requirements Interface (UserWants & Criteria Management)

import { extractWants } from '../engine/geoClient.js';
import { mergeExtracted } from '../engine/wantsMerge.js';
import { NaturalLanguageProcessor } from '../engine/naturalLanguageProcessor.js';

export class SwapDnaPanel {
  constructor(database, onCriteriaUpdated) {
    this.db = database;
    this.onCriteriaUpdated = onCriteriaUpdated;
    this.nlProcessor = new NaturalLanguageProcessor(database);

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'modal-backdrop';
    this.containerEl.id = 'swap-dna-modal';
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
    const wants = this.db.currentUser.userWants;

    this.containerEl.innerHTML = `
      <div class="swap-dna-sheet">
        <!-- Header -->
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--hsh-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            My Swap DNA & Criteria
          </div>
          <button class="chat-close-btn" id="dna-close-btn"></button>
        </div>

        <!-- Body -->
        <div class="swap-dna-body">
          <div style="font-size:12px; color:#64748b; line-height:1.45;">
            These criteria were extracted from your conversational LLM query. Edit existing parameters or type new ones in natural language to update your bilateral match recommendations.
          </div>

          <!-- Add Natural Language Criteria Box with Signature Subtle Red Glow Outline -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Add Extra Requirement in Natural Language</div>
            <div class="dna-nl-add-box hsh-red-glow">
              <input 
                type="text" 
                class="dna-nl-input" 
                id="dna-nl-input" 
                placeholder="e.g. Must have balcony sunset view, or EV charger..." 
              />
              <button class="dna-nl-add-btn" id="dna-nl-submit">Add Tag</button>
            </div>
          </div>

          <!-- Active Criteria Tags -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Active Swap Requirements</div>
            <div class="dna-chip-list" id="dna-active-chips">
              ${[
                wants.pinLabel ? `Near ${wants.pinLabel}${wants.radiusKm ? ` (${wants.radiusKm} km)` : ''}` : (wants.targetCity ? `City: ${wants.targetCity}` : ''),
                ...(wants.preferredLocalities || []),
                wants.bhk,
                wants.maxRent ? `Max rent: ₹${Number(wants.maxRent).toLocaleString('en-IN')}` : '',
                wants.petFriendly ? 'Pets allowed' : '',
                wants.foodPreference ? `Food: ${wants.foodPreference}` : '',
                wants.parkingNeeded ? 'Car parking' : '',
                wants.furnishing || '',
                wants.noiseLevel ? 'Quiet for WFH' : '',
                wants.willingToSwapFurniture ? 'Swap furniture' : '',
                ...(wants.standardRequirements || []).map(r => `${r.category}: ${r.value}`)
              ].filter(Boolean).map(t => `<span class="dna-chip active">${t}</span>`).join('')}
              ${(wants.customCriteria || []).map((crit, idx) => `
                <span class="dna-chip active">
                  ${crit}
                  <span class="dna-chip-remove" data-crit-idx="${idx}">×</span>
                </span>
              `).join('')}
            </div>
          </div>

          <!-- Quick Sliders / Inputs for Manual Edits -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Budget Tolerance Range</div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1e293b;">
              <span>Max Rent Cap</span>
              <span id="dna-rent-val">₹${wants.maxRent.toLocaleString('en-IN')}/mo</span>
            </div>
            <input 
              type="range" 
              min="25000" 
              max="65000" 
              step="1000" 
              value="${wants.maxRent}" 
              id="dna-rent-slider" 
              style="accent-color:var(--hsh-red); cursor:pointer; width:100%;"
            />
          </div>

          <!-- BHK Quick Selector -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Configuration</div>
            <div class="chips-selector">
              <div class="chip-option ${wants.bhk === '1 BHK' ? 'selected' : ''}" data-bhk="1 BHK">1 BHK</div>
              <div class="chip-option ${wants.bhk === '2 BHK' ? 'selected' : ''}" data-bhk="2 BHK">2 BHK</div>
              <div class="chip-option ${wants.bhk === '3 BHK' ? 'selected' : ''}" data-bhk="3 BHK">3 BHK</div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="padding:14px 20px; border-top:1px solid var(--hsh-border-light); display:flex; justify-content:flex-end;">
          <button class="match-chat-btn" id="dna-apply-btn" style="width:100%;">
            Apply Changes & Re-Rank Deck 
          </button>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const closeBtn = this.containerEl.querySelector('#dna-close-btn');
    const applyBtn = this.containerEl.querySelector('#dna-apply-btn');
    const nlInput = this.containerEl.querySelector('#dna-nl-input');
    const nlSubmit = this.containerEl.querySelector('#dna-nl-submit');
    const rentSlider = this.containerEl.querySelector('#dna-rent-slider');
    const rentVal = this.containerEl.querySelector('#dna-rent-val');
    const bhkChips = this.containerEl.querySelectorAll('[data-bhk]');
    const removeBtns = this.containerEl.querySelectorAll('.dna-chip-remove');

    if (closeBtn) closeBtn.addEventListener('click', () => this.hide());

    if (rentSlider) {
      rentSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        rentVal.textContent = `₹${val.toLocaleString('en-IN')}/mo`;
        this.db.currentUser.userWants.maxRent = val;
      });
    }

    bhkChips.forEach(chip => {
      chip.addEventListener('click', () => {
        bhkChips.forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        this.db.currentUser.userWants.bhk = chip.dataset.bhk;
      });
    });

    // Gemini turns plain English into structured requirements, e.g. "should have an EV charger" => Parking: EV Charger
    const handleAddNl = async () => {
      const text = nlInput.value.trim();
      if (!text) return;
      nlInput.value = '';
      nlInput.placeholder = 'Understanding...';
      try {
        const extracted = await extractWants(text, 'extra requirements');
        this.db.currentUser.userWants = mergeExtracted(this.db.currentUser.userWants, extracted, text);
        this.render();
      } catch (e) {
        nlInput.placeholder = e.message;
      }
    };

    if (nlSubmit) nlSubmit.addEventListener('click', handleAddNl);
    if (nlInput) {
      nlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAddNl();
      });
    }

    removeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.critIdx, 10);
        this.db.currentUser.userWants.customCriteria.splice(idx, 1);
        this.render();
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        this.hide();
        this.onCriteriaUpdated(this.db.currentUser.userWants);
      });
    }
  }
}
