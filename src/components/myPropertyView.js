// My Property Listing View (What Aditya Has in Koramangala)

export class MyPropertyView {
  constructor(database, onEdit) {
    this.db = database;
    this.onEdit = onEdit;
  }

  renderTo(containerEl) {
    const user = this.db.currentUser;
    const has = user.userHas;

    containerEl.innerHTML = `
      <div style="flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:16px; background:#f8fafc;">
        <!-- Verification Readiness Banner -->
        <div style="background:linear-gradient(135deg, #009587, #007a6f); color:#ffffff; border-radius:18px; padding:16px; display:flex; align-items:center; justify-content:space-between; box-shadow:0 6px 18px rgba(0,149,135,0.3);">
          <div>
            <div style="font-size:11px; text-transform:uppercase; font-family:var(--font-heading); font-weight:700; color:#ccfbf1;">Swap Readiness Score</div>
            <div style="font-size:24px; font-weight:800; font-family:var(--font-heading);">99.4% Verified</div>
            <div style="font-size:11px; opacity:0.9;">Landlord NOC active • Tenancy Agreement on file</div>
          </div>
          <div style="width:48px; height:48px; border-radius:50%; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:20px;">
            ✓
          </div>
        </div>

        <!-- Property Card Preview -->
        <div style="background:#ffffff; border-radius:20px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:var(--shadow-sm);">
          <div style="position:relative; height:200px;">
            <img src="${has.photos[0]}" alt="${has.title}" style="width:100%; height:100%; object-fit:cover;" />
            <div style="position:absolute; top:12px; left:12px; background:rgba(255,255,255,0.95); padding:4px 10px; border-radius:9999px; font-size:11px; font-weight:700; color:var(--nb-teal-dark);">
              ✓ Listed on NoBroker Swap
            </div>
            <div style="position:absolute; bottom:12px; left:12px; color:#ffffff; font-family:var(--font-heading); font-size:18px; font-weight:800; text-shadow:0 2px 6px rgba(0,0,0,0.6);">
              ₹${has.rent.toLocaleString('en-IN')}/mo
            </div>
          </div>

          <div style="padding:16px; display:flex; flex-direction:column; gap:8px;">
            <div style="font-family:var(--font-heading); font-size:16px; font-weight:700; color:#1e293b;">
              ${has.title}
            </div>
            <div style="font-size:13px; color:#64748b;">
              📍 ${has.locality}, ${has.city}
            </div>
            
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin:6px 0;">
              <span class="req-tick-chip">✓ ${has.bhk}</span>
              <span class="req-tick-chip">✓ ${has.furnishing}</span>
              <span class="req-tick-chip">✓ ${has.sqft} sq.ft</span>
              <span class="req-tick-chip">✓ Pet Friendly</span>
              <span class="req-tick-chip">✓ Covered Parking</span>
            </div>

            <div style="border-top:1px solid #f1f5f9; padding-top:10px; font-size:12px; color:#475569;">
              <strong>🛋️ Furniture Offered for Swap:</strong> ${has.furnitureToSwap.join(', ')}
            </div>

            <div style="display:flex; gap:8px; margin-top:8px;">
              <button class="match-chat-btn" id="edit-my-prop-btn" style="flex:1; padding:9px; font-size:12px;">
                Edit Listing Details ✏️
              </button>
            </div>
          </div>
        </div>

        <!-- Incoming Suitors / Swap Requests -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px;">
          <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b; margin-bottom:12px; display:flex; align-items:center; justify-content:space-between;">
            <span>Incoming Swap Interest</span>
            <span style="background:var(--nb-red-soft); color:var(--nb-red); font-size:11px; padding:2px 8px; border-radius:9999px;">2 Interested</span>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px; padding:10px; background:#f8fafc; border-radius:12px; border:1px solid #e2e8f0;">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop" style="width:38px; height:38px; border-radius:50%; object-fit:cover;" />
              <div style="flex:1;">
                <div style="font-family:var(--font-heading); font-size:12px; font-weight:700;">Priya Deshmukh (Pune)</div>
                <div style="font-size:11px; color:#64748b;">Koregaon Park 2BHK • 97% Match</div>
              </div>
              <span style="font-size:11px; color:var(--nb-teal); font-weight:700;">Mutual Match ✓</span>
            </div>

            <div style="display:flex; align-items:center; gap:10px; padding:10px; background:#f8fafc; border-radius:12px; border:1px solid #e2e8f0;">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop" style="width:38px; height:38px; border-radius:50%; object-fit:cover;" />
              <div style="flex:1;">
                <div style="font-family:var(--font-heading); font-size:12px; font-weight:700;">Rohan Kulkarni (Pune)</div>
                <div style="font-size:11px; color:#64748b;">Viman Nagar 2BHK • 92% Match</div>
              </div>
              <span style="font-size:11px; color:#3b82f6; font-weight:700;">Liked You</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const editBtn = containerEl.querySelector('#edit-my-prop-btn');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        if (this.onEdit) this.onEdit();
      });
    }
  }
}
