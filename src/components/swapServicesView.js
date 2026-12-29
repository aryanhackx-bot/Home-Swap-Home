// Home-Swap-Home Services, Landlord 0% Vacancy Guarantee & Legal Hub

export class SwapServicesView {
  constructor(database) {
    this.db = database;
  }

  renderTo(containerEl) {
    containerEl.innerHTML = `
      <div style="flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:16px; background:#f8fafc;">
        <!-- Hero Header -->
        <div style="background:linear-gradient(135deg, #1e293b, #0f172a); color:#ffffff; border-radius:20px; padding:20px; box-shadow:0 8px 24px rgba(0,0,0,0.2);">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <span style="background:var(--hsh-red); color:#fff; font-size:10px; font-weight:800; padding:2px 8px; border-radius:6px;">OFFICIAL</span>
            <span style="font-family:var(--font-heading); font-size:13px; font-weight:700; color:#5eead4;">Home-Swap-Home Ecosystem</span>
          </div>
          <div style="font-family:var(--font-heading); font-size:20px; font-weight:800; line-height:1.3; margin-bottom:6px;">
            Zero Brokerage. Zero Vacant Days.
          </div>
          <div style="font-size:12px; color:#cbd5e1; line-height:1.45;">
            The safest way for tenants in India to swap permanent rental homes across cities without losing security deposits or breaking tenancy chains.
          </div>
        </div>

        <!-- 1. Landlord 0% Vacancy Guarantee -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#ecfdf5; color:var(--hsh-teal); display:flex; align-items:center; justify-content:center; font-size:18px;">
              ️
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                0 Vacancy Period Guarantee for Owners
              </div>
              <div style="font-size:11px; color:#64748b;">
                100% rental continuity for your landlord
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            When you swap, your incoming tenant begins their lease on the exact day you depart. Home-Swap-Home provides a pre-drafted legal Tri-Party NOC that owners can sign via Aadhaar e-Sign in 2 minutes.
          </div>
          <button class="match-chat-btn" id="generate-noc-btn" style="background:#0f766e; padding:8px 14px; font-size:12px; align-self:flex-start;">
            Download Landlord NOC Draft (PDF) 
          </button>
        </div>

        <!-- 2. Legal Tenancy Transition & E-Sign -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#eff6ff; color:#2563eb; display:flex; align-items:center; justify-content:center; font-size:18px;">
              ️
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                Inter-City Legal Lease Transfer
              </div>
              <div style="font-size:11px; color:#64748b;">
                State stamp duty & registered rental agreements
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            Home-Swap-Home Legal automates digital stamping for Karnataka and Maharashtra state laws, transferring security deposit balances directly between outgoing and incoming tenants.
          </div>
        </div>

        <!-- 3. Furniture Exchange & Packers & Movers -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#fef2f2; color:var(--hsh-red); display:flex; align-items:center; justify-content:center; font-size:18px;">
              
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                Home-Swap-Home Move: 25% Swap Discount
              </div>
              <div style="font-size:11px; color:#64748b;">
                Only move your personal boxes, not heavy beds and sofas
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            By swapping heavy items (sofas, fridge, dining sets) with your counterpart, swappers save up to ₹24,000 on moving costs!
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-family:monospace; background:#f1f5f9; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; color:var(--hsh-red);">
              COUPON: HOMESWAP25
            </span>
            <span style="font-size:11px; color:var(--hsh-teal-dark); font-weight:600;">Active for your account </span>
          </div>
        </div>

        <!-- 4. Swap Prime Pass (Revenue Model) -->
        <div style="background:linear-gradient(135deg, #fffbeb, #fef3c7); border:1.5px solid #fcd34d; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:8px;">
          <div style="font-family:var(--font-heading); font-size:14px; font-weight:800; color:#92400e; display:flex; align-items:center; gap:6px;">
             Home-Swap-Home Prime Pass
          </div>
          <div style="font-size:12px; color:#78350f; line-height:1.4;">
            Unlock unlimited house swipes, 10x bilateral AI matchmaking, dedicated legal executive for landlord NOC, and free agreement e-stamping.
          </div>
          <button class="match-chat-btn" style="background:#d97706; padding:8px 14px; font-size:12px; margin-top:4px;">
            Upgrade to Swap Prime (₹999 / year)
          </button>
        </div>
      </div>
    `;

    const nocBtn = containerEl.querySelector('#generate-noc-btn');
    if (nocBtn) {
      nocBtn.addEventListener('click', () => {
        alert("Generated Tri-Party Landlord NOC for Tranquil Residency Koramangala! Download ready.");
      });
    }
  }
}
