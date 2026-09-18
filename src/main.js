// NoBroker Swap Main Application Coordinator

import { initialDatabase } from './data/database.js';
import { BilateralMatchEngine } from './engine/bilateralMatchEngine.js';
import { NaturalLanguageProcessor } from './engine/naturalLanguageProcessor.js';
import { CardDeck } from './components/cardDeck.js';
import { OnboardingModal } from './components/onboardingModal.js';
import { SwapDnaPanel } from './components/swapDnaPanel.js';
import { ChatModal } from './components/chatModal.js';
import { MatchCelebrationModal } from './components/matchCelebrationModal.js';
import { MlInsightsModal } from './components/mlInsightsModal.js';
import { MyProfileView } from './components/myProfileView.js';
import { SwapServicesView } from './components/swapServicesView.js';
import { NlpDialogModal } from './components/nlpDialogModal.js';

class NoBrokerSwapApp {
  constructor() {
    // Clone initial database
    this.db = JSON.parse(JSON.stringify(initialDatabase));
    this.engine = new BilateralMatchEngine(this.db);
    this.nlProcessor = new NaturalLanguageProcessor(this.db);
    this.activeTab = 'explore';

    // Views & Components
    this.deck = null;
    this.swapDnaPanel = null;
    this.myProfileView = new MyProfileView(this.db, (updatedWants) => {
      this.handleCriteriaUpdated(updatedWants);
    });
    this.swapServicesView = new SwapServicesView(this.db);

    this.init();
  }

  init() {
    this.updateClock();
    setInterval(() => this.updateClock(), 30000);

    // Initial bilateral candidate ranking
    this.refreshRankings();

    // Initialize Card Deck
    const deckWrapper = document.getElementById('deck-wrapper');
    this.deck = new CardDeck(deckWrapper, {
      onSwipeRight: (candidate) => this.handleSwipeLike(candidate),
      onSwipeLeft: (candidate) => this.handleSwipePass(candidate),
      onSwipeUp: (candidate) => this.handleSuperSwap(candidate),
      onWhyMatch: (candidate) => this.openMlDiagnostics(candidate),
      onEmpty: () => {}
    });

    this.deck.setCards(this.rankedCandidates);

    // Swap DNA Panel (Full Form modal)
    this.swapDnaPanel = new SwapDnaPanel(this.db, (updatedWants) => {
      this.handleCriteriaUpdated(updatedWants);
    });

    this.bindEvents();
    this.updateDesktopPanels();
  }

  refreshRankings() {
    this.rankedCandidates = this.engine.getRankedCandidates(
      this.db.currentUser,
      this.db.swapCandidates
    );
  }

  bindEvents() {
    // Device Mode Switcher (Android Mobile vs Desktop Dashboard)
    const btnMobile = document.getElementById('btn-mode-mobile');
    const btnDesktop = document.getElementById('btn-mode-desktop');
    const viewport = document.getElementById('app-viewport');

    if (btnMobile && btnDesktop && viewport) {
      btnMobile.addEventListener('click', () => {
        btnMobile.classList.add('active');
        btnDesktop.classList.remove('active');
        viewport.className = 'app-viewport mode-mobile';
      });

      btnDesktop.addEventListener('click', () => {
        btnDesktop.classList.add('active');
        btnMobile.classList.remove('active');
        viewport.className = 'app-viewport mode-desktop';
        this.updateDesktopPanels();
      });
    }

    // Onboarding Wizard Launcher
    const onbBtn = document.getElementById('btn-restart-onboarding');
    if (onbBtn) {
      onbBtn.addEventListener('click', () => {
        const onb = new OnboardingModal(this.db, (user) => {
          this.handleCriteriaUpdated(user.userWants);
        });
        onb.show();
      });
    }

    // Swap DNA Modal Launcher (from top bar)
    const dnaBtn = document.getElementById('btn-open-dna');
    if (dnaBtn) {
      dnaBtn.addEventListener('click', () => {
        this.openSwapDna();
      });
    }

    // Header Chat Icon
    const chatBtn = document.getElementById('header-chat-btn');
    if (chatBtn) {
      chatBtn.addEventListener('click', () => {
        this.switchTab('chats');
      });
    }

    // Bottom Navigation Tabs
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        this.switchTab(tab);
      });
    });

    // Desktop Left Panel NL Input
    const dNlInput = document.getElementById('desktop-nl-input');
    const dNlBtn = document.getElementById('desktop-nl-btn');
    const handleDesktopNl = () => {
      const text = dNlInput.value.trim();
      if (!text) return;
      dNlInput.value = '';
      const res = this.nlProcessor.processExtraCriteria(text);
      if (res) {
        this.handleCriteriaUpdated(res.updatedPayload);
      }
    };
    if (dNlBtn) dNlBtn.addEventListener('click', handleDesktopNl);
    if (dNlInput) {
      dNlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleDesktopNl();
      });
    }
  }

  handleSwipeLike(candidate) {
    if (candidate.matchResult.bilateralScore >= 80) {
      const matchModal = new MatchCelebrationModal(this.db, candidate, (cand) => {
        this.openChat(cand);
      });
      matchModal.show();
    }
  }

  handleSwipePass(candidate) {
    console.log(`Passed on ${candidate.userHas.title}`);
  }

  handleSuperSwap(candidate) {
    const matchModal = new MatchCelebrationModal(this.db, candidate, (cand) => {
      this.openChat(cand);
    });
    matchModal.show();
  }

  openChat(candidate) {
    const chat = new ChatModal(this.db, candidate);
    chat.show();
  }

  openMlDiagnostics(candidate) {
    const mlModal = new MlInsightsModal(this.db, candidate);
    mlModal.show();
  }

  openSwapDna() {
    this.swapDnaPanel.show();
  }

  handleCriteriaUpdated(updatedWants) {
    this.db.currentUser.userWants = { ...updatedWants };
    this.refreshRankings();
    if (this.deck) {
      this.deck.setCards(this.rankedCandidates);
    }
    this.updateDesktopPanels();
  }

  switchTab(tab) {
    this.activeTab = tab;
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.tab === tab);
    });

    const mainCenter = document.getElementById('main-center-view');
    if (!mainCenter) return;

    if (tab === 'explore') {
      mainCenter.innerHTML = `
        <div class="deck-wrapper" id="deck-wrapper"></div>
      `;
      const deckWrapper = document.getElementById('deck-wrapper');
      this.deck = new CardDeck(deckWrapper, {
        onSwipeRight: (c) => this.handleSwipeLike(c),
        onSwipeLeft: (c) => this.handleSwipePass(c),
        onSwipeUp: (c) => this.handleSuperSwap(c),
        onWhyMatch: (c) => this.openMlDiagnostics(c)
      });
      this.deck.setCards(this.rankedCandidates);
    } else if (tab === 'chats') {
      const topMatch = this.rankedCandidates[0];
      this.openChat(topMatch);
      this.switchTab('explore');
    } else if (tab === 'my-profile') {
      this.myProfileView.renderTo(mainCenter);
    } else if (tab === 'services') {
      this.swapServicesView.renderTo(mainCenter);
    }
  }

  updateDesktopPanels() {
    const wants = this.db.currentUser.userWants;
    const leftChipsContainer = document.getElementById('desktop-dna-chips');
    const rightInsights = document.getElementById('desktop-insights-content');

    // Left Panel: Form Format Preferences
    if (leftChipsContainer) {
      leftChipsContainer.innerHTML = `
        <div class="preferences-form-table" style="font-size:12px;">
          <div class="pref-form-row">
            <span class="pref-form-label">Relocation Route</span>
            <span class="pref-form-value highlight-teal">📍 ${this.db.currentUser.userHas.city} ⇄ ${wants.targetCity}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Localities</span>
            <span class="pref-form-value">${(wants.preferredLocalities || ['Koregaon Park']).join(', ')}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Configuration</span>
            <span class="pref-form-value">🏠 ${wants.bhk}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Max Budget</span>
            <span class="pref-form-value highlight-red">💰 ₹${wants.maxRent.toLocaleString('en-IN')}/mo</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Pet Friendly</span>
            <span class="pref-form-value">${wants.petFriendly ? '🐕 Yes (Dogs OK)' : 'Flexible'}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Food Habits</span>
            <span class="pref-form-value">🥗 ${wants.foodPreference}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Parking</span>
            <span class="pref-form-value">🚗 ${wants.parkingNeeded}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Swap Furniture</span>
            <span class="pref-form-value">${wants.willingToSwapFurniture ? '🛋️ Yes' : 'No'}</span>
          </div>
          ${(wants.customCriteria || []).map(c => `
            <div class="pref-form-row custom-nlp-row">
              <span class="pref-form-label">✨ Custom Note</span>
              <span class="pref-form-value nlp-value-text">${c}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Right Panel: Top Candidate ML Insights
    if (rightInsights && this.rankedCandidates.length > 0) {
      const top = this.rankedCandidates[0];
      const match = top.matchResult;
      const bd = match.breakdown;

      rightInsights.innerHTML = `
        <div style="background:#f0fdfa; border:1px solid #ccfbf1; border-radius:16px; padding:16px; margin-bottom:14px;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
            <span style="font-family:var(--font-heading); font-size:13px; font-weight:800; color:#0f766e;">Top Bilateral Candidate</span>
            <span style="background:var(--nb-teal); color:#fff; font-size:12px; font-weight:800; padding:3px 9px; border-radius:9999px;">
              ${match.bilateralScore}%
            </span>
          </div>
          <div style="font-size:14px; color:#1e293b; font-weight:700;">
            ${top.tenant.name} (${top.userHas.locality}, ${top.userHas.city})
          </div>
          <div style="font-size:12px; color:#64748b; margin-top:3px;">
            Rent: ₹${top.userHas.rent.toLocaleString('en-IN')}/mo • ${top.userHas.bhk}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px; font-size:12px;">
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Location Fit (35%)</span>
              <span style="font-weight:700; color:var(--nb-teal-dark);">${bd.locationFit}/35</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${(bd.locationFit / 35) * 100}%; height:100%; background:var(--nb-teal);"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Rent Parity (25%)</span>
              <span style="font-weight:700; color:var(--nb-red);">${bd.rentParity}/25</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${(bd.rentParity / 25) * 100}%; height:100%; background:var(--nb-red);"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Vibe & Rules (20%)</span>
              <span style="font-weight:700; color:#3b82f6;">${bd.vibeRules}/20</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${(bd.vibeRules / 20) * 100}%; height:100%; background:#3b82f6;"></div>
            </div>
          </div>
        </div>

        <div style="margin-top:16px; padding:12px; background:#f8fafc; border-radius:12px; border:1px solid #e2e8f0; font-size:12px; color:#475569; line-height:1.45;">
          <strong>0 Vacant Days:</strong> Both tenants have verified lease agreements ready to transfer simultaneously on Nov 1st.
        </div>
      `;
    }
  }

  updateClock() {
    const clockEl = document.getElementById('android-clock-time');
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
  }
}

// Bootstrap application on DOM load
window.addEventListener('DOMContentLoaded', () => {
  window.app = new NoBrokerSwapApp();
});
