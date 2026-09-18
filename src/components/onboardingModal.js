// Multi-Step Guided Onboarding Wizard with Natural Language Red-Glow Dialog

import { NaturalLanguageProcessor } from '../engine/naturalLanguageProcessor.js';

export class OnboardingModal {
  constructor(database, onComplete) {
    this.db = database;
    this.onComplete = onComplete;
    this.currentStep = 1;
    this.totalSteps = 4;
    this.nlProcessor = new NaturalLanguageProcessor(database);
    this.verifiedState = false;

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'onboarding-overlay';
    this.containerEl.id = 'onboarding-modal-root';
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
      <div class="onboarding-modal">
        <!-- Header -->
        <div class="onboarding-header">
          <div class="onboarding-top-row">
            <div class="onboarding-brand">
              <img src="https://assets.nobroker.in/static/img/logos/nb_logo_new_trans.svg" alt="NoBroker" style="height:22px;"/>
              <span class="swap-badge-pill">SWAP</span>
            </div>
            <div class="onboarding-step-counter">Step ${this.currentStep} of ${this.totalSteps}</div>
          </div>

          <!-- Progress Track -->
          <div class="onboarding-progress-bar">
            <div class="progress-track-step ${this.currentStep >= 1 ? (this.currentStep > 1 ? 'completed' : 'active') : ''}"></div>
            <div class="progress-track-step ${this.currentStep >= 2 ? (this.currentStep > 2 ? 'completed' : 'active') : ''}"></div>
            <div class="progress-track-step ${this.currentStep >= 3 ? (this.currentStep > 3 ? 'completed' : 'active') : ''}"></div>
            <div class="progress-track-step ${this.currentStep >= 4 ? 'active' : ''}"></div>
          </div>
        </div>

        <!-- Dynamic Body Content -->
        <div class="onboarding-body" id="onboarding-body-content">
          ${this.getStepContentHtml()}
        </div>

        <!-- Footer Navigation -->
        <div class="onboarding-footer">
          ${this.currentStep > 1 ? `
            <button class="onboarding-back-btn" id="onb-back-btn">Back</button>
          ` : `<div></div>`}
          
          <button class="onboarding-next-btn" id="onb-next-btn">
            ${this.currentStep === 4 ? 'Finish & Explore Swaps 🎉' : 'Continue →'}
          </button>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  getStepContentHtml() {
    const user = this.db.currentUser;
    const has = user.userHas;

    switch (this.currentStep) {
      case 1:
        return `
          <div class="onboarding-title">Welcome to NoBroker Swap</div>
          <div class="onboarding-subtitle">
            Relocating to another city in India? Swap your existing rental house directly with someone moving in reverse—0 vacant days for landlords, 0 brokerage, and seamless tenancy transfer.
          </div>

          <div class="welcome-hero-card">
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">⇄</div>
              <div><strong>Bilateral House Matching:</strong> An ML engine matches both what you have and what you want.</div>
            </div>
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">🛡️</div>
              <div><strong>Verified Tenancy:</strong> Tenancy agreement & Iris biometric scan ensure 100% genuine tenants.</div>
            </div>
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">🛋️</div>
              <div><strong>Furniture Exchange:</strong> Swap heavy furniture across cities to eliminate packers & movers stress.</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Your Full Name</label>
            <input type="text" class="form-input" id="reg-name" value="${user.name}" />
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="text" class="form-input" id="reg-phone" value="${user.phone}" />
            </div>
            <div class="form-group">
              <label class="form-label">Work Email</label>
              <input type="text" class="form-input" id="reg-email" value="${user.email}" />
            </div>
          </div>
        `;

      case 2:
        return `
          <div class="onboarding-title">List Your Existing House (What You Have)</div>
          <div class="onboarding-subtitle">
            Candidates in other cities will review this home. Enter your current property details in Bangalore.
          </div>

          <div class="form-group">
            <label class="form-label">Property Title / Description</label>
            <input type="text" class="form-input" id="has-title" value="${has.title}" />
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">City</label>
              <input type="text" class="form-input" id="has-city" value="${has.city}" />
            </div>
            <div class="form-group">
              <label class="form-label">Locality</label>
              <input type="text" class="form-input" id="has-locality" value="${has.locality}" />
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Current Monthly Rent (₹)</label>
              <input type="number" class="form-input" id="has-rent" value="${has.rent}" />
            </div>
            <div class="form-group">
              <label class="form-label">Configuration</label>
              <select class="form-input" id="has-bhk">
                <option value="1 BHK" ${has.bhk === '1 BHK' ? 'selected' : ''}>1 BHK</option>
                <option value="2 BHK" ${has.bhk === '2 BHK' ? 'selected' : ''}>2 BHK</option>
                <option value="3 BHK" ${has.bhk === '3 BHK' ? 'selected' : ''}>3 BHK</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Society Vibe & House Rules</label>
            <div class="chips-selector">
              <div class="chip-option selected">🐕 Pet Friendly</div>
              <div class="chip-option selected">🥗 Non-Veg OK</div>
              <div class="chip-option selected">🚗 Covered Car Parking</div>
              <div class="chip-option selected">⚡ 100% DG Power Backup</div>
              <div class="chip-option selected">🤙 Chill NRI Landlord</div>
            </div>
          </div>
        `;

      case 3:
        return `
          <div class="onboarding-title">NoBroker AI Tenancy & Iris Verification</div>
          <div class="onboarding-subtitle">
            AI analysis of your active rental agreement and facial/Iris biometric vectors against government registry to issue the official Swap Guarantee.
          </div>

          <div class="verification-scan-card">
            <div class="laser-scanner-box">
              <div class="laser-beam"></div>
              <div class="iris-scan-circle">
                <div class="iris-pulse-ring"></div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/></svg>
              </div>
            </div>

            <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; margin-bottom:4px;">
              Document & Iris Match Score: 99.4% Verified
            </div>
            <div style="font-size:12px; color:#94a3b8; max-width:320px;">
              Rental Agreement at Tranquil Heights Koramangala registered. Landlord NOC guarantee generated with 0 vacant days liability.
            </div>

            <div class="verification-status-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              NoBroker Swap Verified Seal Granted
            </div>
          </div>
        `;

      case 4:
        return `
          <div class="onboarding-title">Tell Us What You Want (Natural Language Query)</div>
          <div class="onboarding-subtitle">
            Describe what kind of house you're looking for in your destination city. Our conversational LLM will extract your criteria into a structured JSON payload for bilateral ML ranking.
          </div>

          <!-- Conversational Chat Assistant Feed -->
          <div class="nl-chat-container" id="nl-chat-feed">
            <div class="chat-bubble assistant">
              👋 Hi Aditya! Tell me in plain English: Where are you relocating to, your preferred localities in that city, your rent budget, and any lifestyle preferences (pets, WFH, furniture swap)?
            </div>
          </div>

          <!-- Minimal NoBroker Dialog Box with Signature Subtle Red Glow Outline -->
          <div class="nl-input-wrapper">
            <div class="nl-input-box nb-red-glow">
              <input 
                type="text" 
                class="nl-input-field" 
                id="nl-user-input" 
                placeholder="e.g. 2BHK in Koregaon Park Pune under 40k, pet friendly, non-veg OK..." 
              />
              <button class="nl-send-btn" id="nl-send-btn" title="Send to Assistant">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>

            <!-- Quick Suggestion Prompts -->
            <div class="quick-prompts-row">
              <span class="quick-prompt-chip" data-prompt="Looking for a 2BHK in Koregaon Park Pune under 40k, pet friendly with car parking">
                ✨ Koregaon Park 2BHK under ₹40k, Pet-Friendly
              </span>
              <span class="quick-prompt-chip" data-prompt="Need a quiet 2BHK in Viman Nagar Pune with balcony and furniture swap">
                ✨ Viman Nagar 2BHK with Furniture Swap
              </span>
            </div>

            <!-- Real-Time Extracted JSON Payload Preview -->
            <div style="margin-top:6px;">
              <div style="font-size:11px; font-weight:700; color:#475569; margin-bottom:4px; font-family:var(--font-heading); display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                Transformed JSON Payload (Stored to User Database):
              </div>
              <pre class="json-payload-preview" id="json-preview">${JSON.stringify(this.nlProcessor.extractedPayload, null, 2)}</pre>
            </div>
          </div>
        `;

      default:
        return '';
    }
  }

  attachEvents() {
    const nextBtn = this.containerEl.querySelector('#onb-next-btn');
    const backBtn = this.containerEl.querySelector('#onb-back-btn');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentStep < this.totalSteps) {
          this.saveCurrentStepData();
          this.currentStep++;
          this.render();
        } else {
          // Finish onboarding
          this.saveCurrentStepData();
          this.hide();
          this.onComplete(this.db.currentUser);
        }
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (this.currentStep > 1) {
          this.currentStep--;
          this.render();
        }
      });
    }

    // Step 4 Natural Language Chat events
    if (this.currentStep === 4) {
      const inputEl = this.containerEl.querySelector('#nl-user-input');
      const sendBtn = this.containerEl.querySelector('#nl-send-btn');
      const feedEl = this.containerEl.querySelector('#nl-chat-feed');
      const jsonEl = this.containerEl.querySelector('#json-preview');
      const chips = this.containerEl.querySelectorAll('.quick-prompt-chip');

      const handleSend = () => {
        const text = inputEl.value.trim();
        if (!text) return;

        // Append user bubble
        const userBubble = document.createElement('div');
        userBubble.className = 'chat-bubble user';
        userBubble.textContent = text;
        feedEl.appendChild(userBubble);
        inputEl.value = '';
        feedEl.scrollTop = feedEl.scrollHeight;

        // Process with LLM engine
        setTimeout(() => {
          const result = this.nlProcessor.processOnboardingMessage(text);
          const aiBubble = document.createElement('div');
          aiBubble.className = 'chat-bubble assistant';
          aiBubble.textContent = result.reply;
          feedEl.appendChild(aiBubble);
          feedEl.scrollTop = feedEl.scrollHeight;

          // Update user database and preview
          this.db.currentUser.userWants = { ...result.structuredPayload };
          if (jsonEl) {
            jsonEl.textContent = JSON.stringify(result.structuredPayload, null, 2);
          }
        }, 350);
      };

      if (sendBtn) sendBtn.addEventListener('click', handleSend);
      if (inputEl) {
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') handleSend();
        });
      }

      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          const prompt = chip.dataset.prompt;
          if (inputEl) {
            inputEl.value = prompt;
            handleSend();
          }
        });
      });
    }
  }

  saveCurrentStepData() {
    if (this.currentStep === 1) {
      const name = this.containerEl.querySelector('#reg-name')?.value;
      const phone = this.containerEl.querySelector('#reg-phone')?.value;
      const email = this.containerEl.querySelector('#reg-email')?.value;
      if (name) this.db.currentUser.name = name;
      if (phone) this.db.currentUser.phone = phone;
      if (email) this.db.currentUser.email = email;
    } else if (this.currentStep === 2) {
      const title = this.containerEl.querySelector('#has-title')?.value;
      const city = this.containerEl.querySelector('#has-city')?.value;
      const locality = this.containerEl.querySelector('#has-locality')?.value;
      const rent = parseInt(this.containerEl.querySelector('#has-rent')?.value || '36500', 10);
      const bhk = this.containerEl.querySelector('#has-bhk')?.value;

      if (title) this.db.currentUser.userHas.title = title;
      if (city) this.db.currentUser.userHas.city = city;
      if (locality) this.db.currentUser.userHas.locality = locality;
      if (rent) this.db.currentUser.userHas.rent = rent;
      if (bhk) this.db.currentUser.userHas.bhk = bhk;
    }
  }
}
