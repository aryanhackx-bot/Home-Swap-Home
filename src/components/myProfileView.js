// My Profile View (My House + Key-Value Preferences Form + NLP Plus Dialog)

import { NlpDialogModal } from './nlpDialogModal.js';

export class MyProfileView {
  constructor(database, onPreferencesUpdated) {
    this.db = database;
    this.onPreferencesUpdated = onPreferencesUpdated;
    this.isHouseExpanded = false;
  }

  renderTo(containerEl) {
    this.container = containerEl;
    this.render();
  }

  render() {
    const user = this.db.currentUser;
    const has = user.userHas;
    const wants = user.userWants;

    this.container.innerHTML = `
      <div class="my-profile-container">
        
        <!-- User Top Banner -->
        <div class="profile-user-header">
          <img src="${user.avatar}" alt="${user.name}" class="profile-user-avatar" />
          <div style="flex:1;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="profile-user-name">${user.name}</span>
              <span class="profile-verified-badge">✓ Verified</span>
            </div>
            <div class="profile-user-role">${user.role}</div>
            <div style="font-size:12px; color:#64748b; margin-top:2px;">📍 ${has.locality}, ${has.city}</div>
          </div>
        </div>

        <!-- SECTION 1: MY LISTED HOUSE -->
        <div class="profile-card-section">
          <div class="profile-section-header">
            <div class="profile-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              My Listed House (What I Have)
            </div>
            <span class="profile-status-pill">Active on Swap</span>
          </div>

          <!-- House Quick Summary Card -->
          <div class="my-house-preview-card">
            <div class="house-preview-img-box">
              <img src="${has.photos[0]}" alt="${has.title}" class="house-preview-img" />
              <div class="house-preview-rent-badge">₹${has.rent.toLocaleString('en-IN')}/mo</div>
            </div>

            <div class="house-preview-info">
              <div class="house-preview-title">${has.title}</div>
              <div class="house-preview-sub">
                ${has.locality}, ${has.city} • ${has.bhk} • ${has.sqft} sq.ft
              </div>

              <!-- BOOST MY VISIBILITY BUTTON (Now placed in My House as requested) -->
              <button class="boost-visibility-btn" id="btn-boost-visibility" title="Promote your listing across Pune and Mumbai swappers">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                Boost My Listing Visibility ⚡
              </button>
            </div>
          </div>

          <!-- Expandable House Details Section -->
          ${this.isHouseExpanded ? `
            <div class="house-expanded-details">
              <div class="expanded-form-grid">
                <div class="form-kv-item">
                  <span class="form-kv-key">Society Name</span>
                  <span class="form-kv-val">${has.societyName}</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Floor & Elevators</span>
                  <span class="form-kv-val">${has.floor}</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Security Deposit</span>
                  <span class="form-kv-val">₹${has.deposit.toLocaleString('en-IN')} (Transferable)</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Landlord Agreement</span>
                  <span class="form-kv-val" style="color:var(--nb-teal-dark); font-weight:700;">✓ Tri-Party NOC Pre-Approved</span>
                </div>
              </div>

              <div style="font-size:12px; color:#475569; margin-top:8px;">
                <strong>🛋️ Furniture Offered to Swap Counterpart:</strong>
                <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:4px;">
                  ${has.furnitureToSwap.map(f => `<span class="furniture-pill" style="font-size:11px;">${f}</span>`).join('')}
                </div>
              </div>
            </div>
          ` : ''}

          <!-- Show More / Show Less Button -->
          <button class="show-more-toggle-btn" id="btn-toggle-house-details">
            ${this.isHouseExpanded ? 'Show Less Details ▴' : 'Show Complete House Details ▾'}
          </button>
        </div>

        <!-- SECTION 2: MY SWAP PREFERENCES (FORM FORMAT + PLUS NLP BUTTON) -->
        <div class="profile-card-section">
          <div class="profile-section-header">
            <div class="profile-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              My Swap Preferences
            </div>

            <!-- Small Plus Button to open NLP Dialog with Frosted Glass -->
            <button class="add-pref-plus-btn" id="btn-add-pref-plus" title="Add extra requirement in plain English">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span>Add in English</span>
            </button>
          </div>

          <div style="font-size:12px; color:#64748b; margin-bottom:12px;">
            These structured key-value parameters guide the bilateral ML engine. Tap <strong>+</strong> to add any preference in natural language.
          </div>

          <!-- CLEAN KEY-VALUE FORM FORMAT (Replacing cramped green tiles) -->
          <div class="preferences-form-table">
            <div class="pref-form-row">
              <span class="pref-form-label">Target Relocation City</span>
              <span class="pref-form-value highlight-teal">📍 ${wants.targetCity}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Preferred Localities</span>
              <span class="pref-form-value">${(wants.preferredLocalities || []).join(', ')}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Configuration</span>
              <span class="pref-form-value">🏠 ${wants.bhk} (${wants.furnishing})</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Monthly Rent Budget</span>
              <span class="pref-form-value highlight-red">💰 Up to ₹${wants.maxRent.toLocaleString('en-IN')} / month</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Target Move-in Date</span>
              <span class="pref-form-value">📅 ${wants.moveInDate || 'November 1, 2026'}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Pet Friendliness</span>
              <span class="pref-form-value">${wants.petFriendly ? '🐕 Must Allow Pets (Dogs OK)' : 'Flexible'}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Food Habit Preference</span>
              <span class="pref-form-value">🥗 ${wants.foodPreference}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Parking Requirement</span>
              <span class="pref-form-value">🚗 ${wants.parkingNeeded}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Furniture Swap Willingness</span>
              <span class="pref-form-value">${wants.willingToSwapFurniture ? '🛋️ Yes (Willing to exchange)' : 'No'}</span>
            </div>

            <!-- Custom Criteria added via NLP -->
            ${(wants.customCriteria || []).map((crit, idx) => `
              <div class="pref-form-row custom-nlp-row">
                <span class="pref-form-label">✨ Custom Requirement #${idx + 1}</span>
                <span class="pref-form-value nlp-value-text">
                  ${crit}
                  <span class="remove-crit-x" data-crit-idx="${idx}" title="Remove">×</span>
                </span>
              </div>
            `).join('')}
          </div>

        </div>

      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const toggleHouseBtn = this.container.querySelector('#btn-toggle-house-details');
    const boostBtn = this.container.querySelector('#btn-boost-visibility');
    const plusBtn = this.container.querySelector('#btn-add-pref-plus');
    const removeBtns = this.container.querySelectorAll('.remove-crit-x');

    // Toggle House Details (Show More / Show Less)
    if (toggleHouseBtn) {
      toggleHouseBtn.addEventListener('click', () => {
        this.isHouseExpanded = !this.isHouseExpanded;
        this.render();
      });
    }

    // Boost Listing Visibility button
    if (boostBtn) {
      boostBtn.addEventListener('click', () => {
        boostBtn.style.transform = 'scale(1.05)';
        setTimeout(() => { boostBtn.style.transform = 'none'; }, 250);
        alert("⚡ Visibility Boosted!\nYour Koramangala flat has been prioritized at the top of the swap queue for 16 verified candidates in Pune looking for Bangalore.");
      });
    }

    // Plus button to open frosted NLP dialog with subtle red glow
    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        const nlpModal = new NlpDialogModal(this.db, (addedText, updatedPayload) => {
          this.render();
          if (this.onPreferencesUpdated) {
            this.onPreferencesUpdated(updatedPayload);
          }
        });
        nlpModal.show();
      });
    }

    // Remove custom criteria
    removeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.critIdx, 10);
        this.db.currentUser.userWants.customCriteria.splice(idx, 1);
        this.render();
        if (this.onPreferencesUpdated) {
          this.onPreferencesUpdated(this.db.currentUser.userWants);
        }
      });
    });
  }
}
