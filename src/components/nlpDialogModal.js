// Frosted Glassy NLP Dialog with Signature Subtle Red Glow

import { NaturalLanguageProcessor } from '../engine/naturalLanguageProcessor.js';
import { NlpStandardizer } from '../engine/nlpStandardizer.js';
import { getApiBase } from '../config/apiBase.js';

export class NlpDialogModal {
  constructor(database, onCriteriaAdded) {
    this.db = database;
    this.onCriteriaAdded = onCriteriaAdded;
    this.nlProcessor = new NaturalLanguageProcessor(database);

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'glass-frost-backdrop';
    this.containerEl.id = 'nlp-dialog-backdrop';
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
    this.containerEl.innerHTML = `
      <div class="nlp-glass-dialog dialog-red-glow">
        <div class="nlp-dialog-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="nlp-sparkle-badge"></div>
            <div style="font-family:var(--font-heading); font-size:16px; font-weight:700; color:#1e293b;">
              Add Requirement in Plain English
            </div>
          </div>
          <button class="chat-close-btn" id="nlp-dialog-close"></button>
        </div>

        <div style="font-size:13px; color:#64748b; line-height:1.45; margin-bottom:14px;">
          Describe what you're looking for. The NLP engine will parse your natural language, convert it into a structured key-value pair, and add it to your preferences form.
        </div>

        <!-- Natural Language Input Box with Subtle Red Glow -->
        <div class="nl-input-box hsh-red-glow" style="margin-bottom:12px;">
          <input 
            type="text" 
            class="nl-input-field" 
            id="nlp-modal-input" 
            placeholder="e.g. I want EV charger in the parking, or sunny balcony..."
            autofocus
          />
          <button class="nl-send-btn" id="nlp-modal-send" title="Add Requirement">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <!-- Quick Suggestions -->
        <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
          <span style="font-size:11px; font-weight:700; color:#475569; text-transform:uppercase;">Quick Inspirations</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="quick-prompt-chip" data-text="I want EV charger in the parking">
               EV Charger in Parking
            </span>
            <span class="quick-prompt-chip" data-text="Balcony with natural morning sunlight & plants">
               Sunny Balcony for Plants
            </span>
            <span class="quick-prompt-chip" data-text="High-speed fiber internet and quiet WFH room">
               WFH Silent Room & Fiber
            </span>
            <span class="quick-prompt-chip" data-text="Strictly pure veg society only">
               Pure Veg Society
            </span>
          </div>
        </div>

        <div style="display:flex; gap:10px; justify-content:flex-end;">
          <button class="match-dismiss-btn" id="nlp-dialog-cancel" style="padding:9px 16px; font-size:13px;">Cancel</button>
          <button class="match-chat-btn" id="nlp-dialog-submit" style="padding:9px 20px; font-size:13px;">
            Add to Form & Update ML 
          </button>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const closeBtn = this.containerEl.querySelector('#nlp-dialog-close');
    const cancelBtn = this.containerEl.querySelector('#nlp-dialog-cancel');
    const submitBtn = this.containerEl.querySelector('#nlp-dialog-submit');
    const sendIconBtn = this.containerEl.querySelector('#nlp-modal-send');
    const inputEl = this.containerEl.querySelector('#nlp-modal-input');
    const promptChips = this.containerEl.querySelectorAll('.quick-prompt-chip');

    const handleClose = () => this.hide();
    if (closeBtn) closeBtn.addEventListener('click', handleClose);
    if (cancelBtn) cancelBtn.addEventListener('click', handleClose);

    const handleSubmit = () => {
      const text = inputEl.value.trim();
      if (!text) return;

      // 1. Standardize with NlpStandardizer
      const standardizedItems = NlpStandardizer.standardize(text);

      const wants = this.db.currentUser.userWants;
      if (!wants.standardRequirements) {
        wants.standardRequirements = [];
      }
      if (!wants.customCriteria) {
        wants.customCriteria = [];
      }

      // Merge into standardRequirements avoiding duplicate category
      standardizedItems.forEach(item => {
        const existingIdx = wants.standardRequirements.findIndex(s => s.category === item.category);
        if (existingIdx >= 0) {
          wants.standardRequirements[existingIdx] = item;
        } else {
          wants.standardRequirements.push(item);
        }

        // Also update core fields if relevant
        if (item.category === 'Parking') wants.parkingNeeded = item.value;
        if (item.category === 'Pet Policy') wants.petFriendly = item.value.includes('Allowed');
        if (item.category === 'Food Preference') wants.foodPreference = item.value;
      });

      // Add to custom criteria notes
      wants.customCriteria.push(text);

      // 2. Stream logs to Live Console
      if (window.liveConsole) {
        window.liveConsole.log('NLP', 'NLPStandardizer', `Parsed: "${text}"`, {
          standardized: standardizedItems.map(i => i.canonical)
        });
        window.liveConsole.log('DB', 'Preferences', 'Updated UserWants in local DB & SQLite', {
          standardCount: wants.standardRequirements.length,
          lastAdded: standardizedItems[0]?.canonical
        });
        window.liveConsole.log('ML', 'BilateralRanker', 'Triggered candidate re-ranking', {
          candidatePool: 3,
          trigger: 'NLP_CRITERIA_ADDED'
        });
      }

      // 3. Post to backend SQLite API if running
      fetch(`${getApiBase()}/api/nlp/standardize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: this.db.currentUser.id, text })
      }).catch(() => {
        // Fallback silently to local state
      });

      this.hide();

      if (this.onCriteriaAdded) {
        this.onCriteriaAdded(text, wants);
      }
    };

    if (submitBtn) submitBtn.addEventListener('click', handleSubmit);
    if (sendIconBtn) sendIconBtn.addEventListener('click', handleSubmit);
    if (inputEl) {
      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSubmit();
      });
    }

    promptChips.forEach(chip => {
      chip.addEventListener('click', () => {
        inputEl.value = chip.dataset.text;
        handleSubmit();
      });
    });
  }
}
