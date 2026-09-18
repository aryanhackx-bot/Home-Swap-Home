// In-App Swap Messenger & 5-Step Tenancy Transition Tracker

export class ChatModal {
  constructor(database, candidate) {
    this.db = database;
    this.candidate = candidate;
    this.activeStep = 2; // Step 2: Virtual Walkthrough

    this.containerEl = document.createElement('div');
    this.containerEl.className = 'modal-backdrop';
    this.containerEl.id = 'chat-modal-root';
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
    const tenant = this.candidate.tenant;
    const candHas = this.candidate.userHas;
    const matchRecord = this.db.activeMatches.find(m => m.candidateId === this.candidate.id) || {
      messages: [
        { sender: "system", text: `🎉 It's a Mutual Swap Match! Aditya's Koramangala Flat ⇄ ${tenant.name}'s ${candHas.locality} Flat. Both verified by NoBroker Swap.`, time: "Just now" },
        { sender: "candidate", text: `Hi Aditya! Thrilled to match with your Koramangala flat. I'm moving to Bangalore for my new office campus in Nov.`, time: "Just now" }
      ]
    };

    this.containerEl.innerHTML = `
      <div class="chat-modal-window">
        <!-- Header -->
        <div class="chat-modal-header">
          <div class="chat-user-profile">
            <img src="${tenant.avatar}" alt="${tenant.name}" class="chat-avatar" />
            <div>
              <div class="chat-name">${tenant.name}</div>
              <div class="chat-status-sub">
                <span style="width:6px; height:6px; border-radius:50%; background:#10b981;"></span>
                Online • ${candHas.locality}, ${candHas.city}
              </div>
            </div>
          </div>
          <button class="chat-close-btn" id="chat-close-btn">✕</button>
        </div>

        <!-- 5-Stage Tenancy Transition Stepper -->
        <div class="transition-stepper-bar">
          <div class="stepper-label-row">
            <span>Tenancy Transition Pipeline</span>
            <span class="stepper-current-desc">Stage ${this.activeStep} of 5: Virtual Walkthrough</span>
          </div>
          <div class="stepper-steps-track">
            <div class="stepper-pill completed" title="1. Mutual Match"></div>
            <div class="stepper-pill ${this.activeStep >= 2 ? (this.activeStep > 2 ? 'completed' : 'active') : ''}" title="2. Video Tour"></div>
            <div class="stepper-pill ${this.activeStep >= 3 ? (this.activeStep > 3 ? 'completed' : 'active') : ''}" title="3. Landlord NOC & Agreement"></div>
            <div class="stepper-pill ${this.activeStep >= 4 ? (this.activeStep > 4 ? 'completed' : 'active') : ''}" title="4. Furniture Handover"></div>
            <div class="stepper-pill ${this.activeStep >= 5 ? 'active' : ''}" title="5. Keys Handover"></div>
          </div>
        </div>

        <!-- Chat Feed -->
        <div class="chat-messages-feed" id="chat-feed-box">
          ${matchRecord.messages.map(msg => `
            <div class="chat-bubble-row ${msg.sender === 'user' ? 'sent' : 'received'}">
              <div class="chat-msg-text" style="${msg.sender === 'system' ? 'background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; font-size:12px;' : ''}">
                ${msg.text}
              </div>
              <div class="chat-msg-time">${msg.time}</div>
            </div>
          `).join('')}
        </div>

        <!-- Shortcut Action Pills -->
        <div class="chat-shortcuts-bar">
          <button class="chat-action-btn" data-action="video-tour">
            📹 Request Virtual Tour
          </button>
          <button class="chat-action-btn" data-action="landlord-noc">
            📝 Landlord 0% Vacancy NOC
          </button>
          <button class="chat-action-btn" data-action="furniture-list">
            🛋️ Furniture Swap List
          </button>
          <button class="chat-action-btn" data-action="movers-discount">
            🚚 NoBroker Move 25% Off
          </button>
        </div>

        <!-- Input Bar -->
        <div class="chat-input-bar">
          <input 
            type="text" 
            class="chat-text-input" 
            id="chat-user-input" 
            placeholder="Type your swap terms or query..." 
          />
          <button class="chat-send-btn" id="chat-send-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    `;

    this.attachEvents(matchRecord);
  }

  attachEvents(matchRecord) {
    const closeBtn = this.containerEl.querySelector('#chat-close-btn');
    const inputEl = this.containerEl.querySelector('#chat-user-input');
    const sendBtn = this.containerEl.querySelector('#chat-send-btn');
    const feedBox = this.containerEl.querySelector('#chat-feed-box');
    const shortcuts = this.containerEl.querySelectorAll('.chat-action-btn');

    if (closeBtn) closeBtn.addEventListener('click', () => this.hide());

    const sendMessage = (text, isUser = true) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble-row ${isUser ? 'sent' : 'received'}`;
      bubble.innerHTML = `
        <div class="chat-msg-text">${text}</div>
        <div class="chat-msg-time">Just now</div>
      `;
      feedBox.appendChild(bubble);
      feedBox.scrollTop = feedBox.scrollHeight;

      if (isUser) {
        // Counterpart simulated reply
        setTimeout(() => {
          let reply = "Sounds great! My landlord has already given the written NOC via NoBroker, so there's zero vacant period. When would you like to do the video walkthrough?";
          if (text.includes("furniture") || text.includes("sofa")) {
            reply = "I'd love to swap my solid teak sofa and Bosch front-loader for your living room setup! That saves both of us over ₹18,000 in inter-city shipping.";
          } else if (text.includes("video") || text.includes("tour")) {
            reply = "Done! I've sent a calendar invite for a 15-minute video walkthrough tomorrow at 6:30 PM.";
            this.activeStep = 3;
            const stepperDesc = this.containerEl.querySelector('.stepper-current-desc');
            if (stepperDesc) stepperDesc.textContent = "Stage 3 of 5: Landlord NOC & Tenancy Transfer";
            const pills = this.containerEl.querySelectorAll('.stepper-pill');
            if (pills[1]) pills[1].classList.add('completed');
            if (pills[2]) pills[2].classList.add('active');
          }
          sendMessage(reply, false);
        }, 800);
      }
    };

    const handleSend = () => {
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = '';
      sendMessage(text, true);
    };

    if (sendBtn) sendBtn.addEventListener('click', handleSend);
    if (inputEl) {
      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }

    shortcuts.forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'video-tour') {
          sendMessage("Can we schedule a 15-min virtual walkthrough of the flats this week?", true);
        } else if (action === 'landlord-noc') {
          sendMessage("I have verified my landlord's NOC on NoBroker Swap. Rent handover will be seamless on Nov 1st.", true);
        } else if (action === 'furniture-list') {
          sendMessage("Let's confirm the list of furniture items we are swapping: living room sofa, dining table, and washing machine.", true);
        } else if (action === 'movers-discount') {
          sendMessage("NoBroker Move coupon applied: 25% discount for verified house swappers!", true);
        }
      });
    });

    // Auto-scroll to bottom
    feedBox.scrollTop = feedBox.scrollHeight;
  }
}
