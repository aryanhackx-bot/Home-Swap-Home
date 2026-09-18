// Bilateral ML Match Explainability & Diagnostics Modal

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
    const tenant = this.candidate.tenant;
    const bd = match.breakdown;

    this.containerEl.innerHTML = `
      <div class="swap-dna-sheet">
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            ML Bilateral Match Diagnostics
          </div>
          <button class="chat-close-btn" id="ml-close-btn">✕</button>
        </div>

        <div class="swap-dna-body">
          <div style="background:linear-gradient(135deg, #0f172a, #1e293b); color:#ffffff; padding:18px; border-radius:18px; display:flex; align-items:center; justify-content:space-between;">
            <div>
              <div style="font-size:12px; color:#94a3b8; font-family:var(--font-heading);">Bilateral Swap Probability</div>
              <div style="font-size:32px; font-weight:800; color:#5eead4; font-family:var(--font-heading);">${match.bilateralScore}% Match</div>
              <div style="font-size:11px; color:#cbd5e1; margin-top:2px;">Reciprocal fit between BLR and PNQ</div>
            </div>
            <div style="width:54px; height:54px; border-radius:50%; border:4px solid #14b8a6; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">
              97/100
            </div>
          </div>

          <div style="font-size:13px; color:#334155; line-height:1.5; background:#f0fdfa; padding:12px 14px; border-radius:12px; border:1px solid #ccfbf1;">
            💡 <strong>Why this was suggested:</strong> ${match.whyMatch}
          </div>

          <!-- Compatibility Breakdown Bars -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Compatibility Breakdown</div>

            <!-- 1. Location Fit -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>📍 City & Relocation Fit (35% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${bd.locationFit}/35</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${(bd.locationFit / 35) * 100}%; height:100%; background:var(--nb-teal);"></div>
              </div>
            </div>

            <!-- 2. Rent Parity -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>💰 Rent Parity & Zero Deposit Lock (25% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${bd.rentParity}/25</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${(bd.rentParity / 25) * 100}%; height:100%; background:var(--nb-red);"></div>
              </div>
            </div>

            <!-- 3. Vibe, Pets, Society -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>🐕 Vibe, Pet & Society Rules (20% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${bd.vibeRules}/20</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${(bd.vibeRules / 20) * 100}%; height:100%; background:#3b82f6;"></div>
              </div>
            </div>

            <!-- 4. Furniture & Timing -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>🛋️ Furniture Exchange & Move-in Timing (20% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${bd.furnitureTiming}/20</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${(bd.furnitureTiming / 20) * 100}%; height:100%; background:#ff9800;"></div>
              </div>
            </div>
          </div>

          <!-- Landlord & Society Vibe Report -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Verified Society & Landlord Vibe</div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:12px; font-size:12px; color:#475569; display:flex; flex-direction:column; gap:6px;">
              <div><strong>👤 Landlord Profile:</strong> ${candHas.vibe.landlordVibe}</div>
              <div><strong>🐾 Pet Policy:</strong> ${candHas.vibe.petFriendly ? 'Permitted by Society Bylaws (Dogs & Cats)' : 'No Pets'}</div>
              <div><strong>🚗 Parking:</strong> ${candHas.vibe.parking}</div>
              <div><strong>⚡ Society Power:</strong> 100% DG Backup for WFH laptops and WiFi</div>
            </div>
          </div>
        </div>

        <div style="padding:14px 20px; border-top:1px solid var(--nb-border-light);">
          <button class="match-chat-btn" id="ml-okay-btn" style="width:100%;">
            Close Diagnostics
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
