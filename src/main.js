// Home-Swap-Home Main Application Coordinator
import { getApiBase } from './config/apiBase.js';
import { installKeyboardAvoidance } from './config/keyboard.js';
import { installSecureFetch } from './config/secureFetch.js';

import { BilateralMatchEngine } from './engine/bilateralMatchEngine.js';
import { NaturalLanguageProcessor } from './engine/naturalLanguageProcessor.js';
import { CardDeck } from './components/cardDeck.js';
import { OnboardingModal } from './components/onboardingModal.js';
import { SwapDnaPanel } from './components/swapDnaPanel.js';
import { ChatModal } from './components/chatModal.js';
import { ChatListView } from './components/chatListView.js';
import { TutorialOverlay } from './components/tutorialOverlay.js';
import { MatchCelebrationModal } from './components/matchCelebrationModal.js';
import { MyProfileView } from './components/myProfileView.js';
import { VacationView } from './components/vacationView.js';
import { KycFlow } from './components/kycFlow.js';
import { LiveConsole } from './components/liveConsole.js';
import { AdminDashboard } from './components/adminDashboard.js';
import { renderRequirementsList } from './components/requirementsList.js';
import { AssistantChat } from './components/assistantChat.js';
import { SubscriptionSheet, isPremiumHome, canSeePremium } from './components/subscriptionSheet.js';
import { fetchMatches } from './components/chatListView.js';
import { loadSession, clearSession } from './config/session.js';
import { extractWants } from './engine/geoClient.js';
import { mergeExtracted } from './engine/wantsMerge.js';
import { readIncomingShare, clearIncomingShare, fetchSharedListing, recordShareJoin } from './components/shareListing.js';

const MAX_RADIUS_KM = 50;
const MATCH_POLL_MS = 8000;

const ICON_UNDO = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
const ICON_STAR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';

class HomeSwapHomeApp {
  constructor(db) {
    this.db = db;
    this.db.matches = this.db.matches || [];
    this.engine = new BilateralMatchEngine(this.db);
    this.nlProcessor = new NaturalLanguageProcessor(this.db);
    this.activeTab = 'explore';
    this.swipedIds = new Set();

    if (!window.liveConsole) window.liveConsole = new LiveConsole();

    this.deck = null;
    this.myProfileView = new MyProfileView(this.db, {
      onPreferencesUpdated: (wants) => this.handleCriteriaUpdated(wants),
      onVerify: () => this.openKyc(),
      onSubscribe: () => this.openPlans()
    });
    this.chatListView = new ChatListView(this.db, {
      onOpenMatch: (match) => this.openMatchChat(match),
      onOpenAssistant: () => new AssistantChat(this.db).show()
    });
    this.vacationView = new VacationView({ onPlans: () => this.openPlans('Vacation Swap is part of Swap Elite.') });
    this.adminDashboard = new AdminDashboard(this.db, () => this.switchTab('explore'));
    this.swapDnaPanel = new SwapDnaPanel(this.db, (wants) => this.handleCriteriaUpdated(wants));

    this.updateClock();
    setInterval(() => this.updateClock(), 30000);
    this.refreshRankings();
    this.bindEvents();
    this.switchTab('explore');
    this.updateDesktopPanels();
    this.syncMatches();
    this.matchPoll = setInterval(() => {
      this.syncMatches();
      this.syncListings();
    }, MATCH_POLL_MS);
    // Coming back to the app (or the browser tab) refreshes homes straight away
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.syncListings();
        this.syncMatches();
      }
    });
    this.handleIncomingShare();
  }

  /**
   * Pull matches from the backend. A live partner can create a match from their own phone,
   * so new matches are announced here too.
   */
  /**
   * Homes are added all the time (someone signs up and lists), so the deck must not be frozen at
   * whatever existed when the app opened. Re-download the listings, re-rank them for this user
   * and slip new homes into the deck.
   */
  async syncListings() {
    if (this.syncingListings) return;
    this.syncingListings = true;
    try {
      const res = await fetch(`${getApiBase()}/api/properties`);
      if (!res.ok) return;
      const data = await res.json();
      const known = new Set(this.db.swapCandidates.map(c => c.id));
      this.db.swapCandidates = (data.properties || []).map(toSwapCandidate);
      this.refreshRankings();
      const newIds = this.db.swapCandidates.filter(c => !known.has(c.id) && c.ownerId !== this.db.currentUser.id);
      if (this.activeTab === 'explore' && this.deck) {
        const added = this.deck.syncCards(this.deckCandidates());
        if (added > 0) {
          this.toast(added === 1 ? 'A new home just joined that fits your search.' : `${added} new homes just joined that fit your search.`);
          const superBtn = document.getElementById('deck-super-btn');
          if (superBtn) superBtn.disabled = false;
        }
      } else if (newIds.length > 0) {
        this.newHomesWaiting = true;
      }
      this.updateDesktopPanels();
    } catch {
      // Offline or backend restarting: keep the deck as it is and retry on the next tick
    } finally {
      this.syncingListings = false;
    }
  }

  async syncMatches() {
    let matches;
    try {
      matches = await fetchMatches(this.db.currentUser.id);
    } catch {
      return;
    }
    const known = new Set((this.db.matches || []).map(m => m.id));
    const fresh = this.matchesLoaded ? matches.filter(m => !known.has(m.id)) : [];
    this.db.matches = matches;
    this.matchesLoaded = true;
    this.updateMatchesBadge();
    fresh.forEach(m => this.toast(`New match with ${m.partner.name}. Say hello in Matches.`));
  }

  toast(text) {
    const t = document.createElement('div');
    t.className = 'app-toast';
    t.setAttribute('role', 'status');
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  openPlans(reason = '') {
    new SubscriptionSheet(this.db, {
      reason,
      onChange: () => {
        if (this.activeTab === 'explore') this.renderExplore(document.getElementById('main-center-view'));
        if (this.activeTab === 'my-profile') this.switchTab('my-profile');
      }
    }).show();
  }

  refreshRankings() {
    // Never show the user's own listing as a swap candidate
    const others = this.db.swapCandidates.filter(c => !this.db.currentUser.id || c.ownerId !== this.db.currentUser.id);
    this.rankedCandidates = this.engine.getRankedCandidates(this.db.currentUser, others);
  }

  /**
   * Cards for the deck: unseen homes, and with a map pin only those inside the search radius
   */
  deckCandidates() {
    const unseen = this.rankedCandidates.filter(c => !this.swipedIds.has(c.id));
    const wants = this.db.currentUser.userWants || {};
    const inRange = wants.pin ? unseen.filter(c => c.matchResult.withinRadius !== false) : unseen;
    // A home shared with this user always comes first, even outside their search radius
    const shared = this.sharedListing && unseen.find(c => c.id === this.sharedListing.propertyId);
    return shared ? [shared, ...inRange.filter(c => c !== shared)] : inRange;
  }

  /**
   * The user arrived through someone's shared swap link: count the join and pin that home first
   */
  async handleIncomingShare() {
    const code = readIncomingShare();
    if (!code) return;
    clearIncomingShare();
    const listing = await fetchSharedListing(code).catch(() => null);
    if (!listing || listing.ownerId === this.db.currentUser.id) return;
    recordShareJoin(code, this.db.currentUser.id);
    if (!listing.active) {
      this.toast(`${listing.ownerFirstName}'s home has already been swapped.`);
      return;
    }
    this.sharedListing = listing;
    if (this.activeTab === 'explore') this.renderExplore(document.getElementById('main-center-view'));
    this.toast(`${listing.ownerFirstName} shared their ${listing.locality} home with you. It is your first card.`);
  }

  bindEvents() {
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

    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    bind('btn-restart-onboarding', () => {
      new OnboardingModal(this.db, (user) => this.handleCriteriaUpdated(user.userWants)).show();
    });
    bind('btn-open-dna', () => this.swapDnaPanel.show());
    bind('btn-open-tutorial', () => {
      if (this.activeTab !== 'explore') this.switchTab('explore');
      new TutorialOverlay({ force: true }).show();
    });
    bind('btn-open-admin', () => this.switchTab('admin'));
    bind('header-chat-btn', () => this.switchTab('chats'));

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => this.switchTab(item.dataset.tab));
    });

    const dNlInput = document.getElementById('desktop-nl-input');
    const handleDesktopNl = async () => {
      const text = dNlInput.value.trim();
      if (!text) return;
      dNlInput.value = '';
      try {
        const extracted = await extractWants(text, 'extra requirements');
        this.handleCriteriaUpdated(mergeExtracted(this.db.currentUser.userWants, extracted, text));
      } catch (e) {
        this.toast(e.message);
      }
    };
    bind('desktop-nl-btn', handleDesktopNl);
    if (dNlInput) dNlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleDesktopNl(); });
  }

  // ---------- Explore ----------

  renderExplore(container) {
    container.innerHTML = `
      <div class="deck-area">
        <div class="deck-toolbar">
          <button type="button" class="deck-tool-btn" id="deck-undo-btn" disabled>${ICON_UNDO}<span>Undo</span></button>
          <button type="button" class="deck-tool-btn super" id="deck-super-btn">${ICON_STAR}<span>Super Swap</span></button>
        </div>
        <div class="deck-wrapper" id="deck-wrapper"></div>
      </div>
    `;
    const undoBtn = container.querySelector('#deck-undo-btn');
    const superBtn = container.querySelector('#deck-super-btn');
    const nav = document.getElementById('bottom-nav');

    this.deck = new CardDeck(container.querySelector('#deck-wrapper'), {
      onSwipeRight: (c) => this.handleSwipe(c, 'like'),
      onSwipeLeft: (c) => this.handleSwipe(c, 'pass'),
      onSwipeUp: (c) => this.handleSwipe(c, 'super'),
      onHistoryChange: (canUndo) => { undoBtn.disabled = !canUndo; },
      onScrollDirection: (dir) => nav && nav.classList.toggle('nav-hidden', dir === 'down'),
      onEmpty: () => { superBtn.disabled = true; },
      isLocked: (c) => isPremiumHome(c) && !canSeePremium(this.db.currentUser),
      onLocked: () => this.openPlans('This is a premium home. Swap Plus unlocks premium homes and lets you swap with them.'),
      renderEmpty: (el) => this.renderDeckEmpty(el)
    });
    undoBtn.addEventListener('click', () => this.undoSwipe());
    superBtn.addEventListener('click', () => this.deck.triggerSuperSwap());
    this.deck.setCards(this.deckCandidates());
    superBtn.disabled = this.deck.cards.length === 0;
  }

  renderDeckEmpty(el) {
    const wants = this.db.currentUser.userWants || {};
    const radius = Number(wants.radiusKm) || 0;
    const outside = this.rankedCandidates.filter(c => !this.swipedIds.has(c.id) && c.matchResult.withinRadius === false);
    const nextRadius = Math.min(MAX_RADIUS_KM, radius * 2 || 10);
    const gainNext = outside.filter(c => c.matchResult.distanceKm <= nextRadius).length;

    if (wants.pin && outside.length > 0) {
      el.innerHTML = `
        <div class="deck-empty">
          <div class="deck-empty-title">That's every home within ${radius} km</div>
          <div class="deck-empty-text">Do you want to increase your range to see more properties? ${gainNext ? `${gainNext} more ${gainNext === 1 ? 'home is' : 'homes are'} within ${nextRadius} km.` : `The nearest other home is ${Math.round(Math.min(...outside.map(c => c.matchResult.distanceKm)))} km from your pin.`}</div>
          <div class="deck-empty-actions">
            ${radius < MAX_RADIUS_KM ? `<button type="button" class="primary-pill-btn" id="deck-expand-btn">Increase range to ${nextRadius} km</button>` : ''}
            <button type="button" class="secondary-pill-btn" id="deck-all-btn">Show homes in all cities</button>
          </div>
        </div>`;
      const expand = el.querySelector('#deck-expand-btn');
      if (expand) expand.addEventListener('click', () => this.setRadius(nextRadius));
      el.querySelector('#deck-all-btn').addEventListener('click', () => this.setRadius(100000));
      return;
    }
    el.innerHTML = `
      <div class="deck-empty">
        <div class="deck-empty-title">You've seen every match</div>
        <div class="deck-empty-text">New homes are listed every day. Adjust your requirements in My Profile, or review the homes you passed on.</div>
        <div class="deck-empty-actions">
          <button type="button" class="secondary-pill-btn" id="deck-review-btn">Review passed homes</button>
        </div>
      </div>`;
    el.querySelector('#deck-review-btn').addEventListener('click', () => {
      this.swipedIds = new Set(this.db.matches.map(m => m.partnerPropertyId));
      this.renderExplore(document.getElementById('main-center-view'));
    });
  }

  setRadius(km) {
    this.db.currentUser.userWants = { ...this.db.currentUser.userWants, radiusKm: km };
    this.refreshRankings();
    this.renderExplore(document.getElementById('main-center-view'));
    this.logEvent('ui_interaction', 'SwipeDeck', { action: 'RADIUS_CHANGED', radiusKm: km });
  }

  async handleSwipe(candidate, action) {
    this.swipedIds.add(candidate.id);
    const score = candidate.matchResult.bilateralScore;
    if (window.liveConsole) {
      window.liveConsole.log('UI', 'SwipeDeck', `Swiped ${action.toUpperCase()} on "${candidate.userHas.title}"`, { candidateId: candidate.id, internalScore: score });
    }
    let result = {};
    try {
      const res = await fetch(`${getApiBase()}/api/swaps/swipe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: this.db.currentUser.id, candidateId: candidate.id, action, bilateralScore: score })
      });
      result = await res.json();
    } catch {
      return;
    }
    // The backend decides mutual matches: live swappers must like each other; seeded ones like back on a strong fit
    if (!result.isMutual) return;
    await this.syncMatches();
    new MatchCelebrationModal(this.db, candidate, () => {
      const match = this.db.matches.find(m => m.id === result.matchId);
      if (match) this.openMatchChat(match);
    }).show();
  }

  undoSwipe() {
    const last = this.deck.undo();
    if (!last) return;
    this.swipedIds.delete(last.id);
    fetch(`${getApiBase()}/api/swaps/undo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: this.db.currentUser.id, candidateId: last.id })
    }).catch(() => {});
    this.logEvent('ui_interaction', 'SwipeDeck', { action: 'UNDO', candidateId: last.id, undone: last.action });
  }

  updateMatchesBadge() {
    const badge = document.getElementById('matches-badge');
    if (!badge) return;
    const n = (this.db.matches || []).length;
    badge.hidden = n === 0;
    badge.textContent = String(n);
  }

  openMatchChat(match) {
    new ChatModal(this.db, match, {
      onChanged: () => {
        this.syncMatches();
        if (this.activeTab === 'chats') this.chatListView.renderTo(document.getElementById('main-center-view'));
      }
    }).show();
  }

  openKyc() {
    new KycFlow(this.db, () => {
      if (this.activeTab === 'my-profile') this.switchTab('my-profile');
    }).show();
  }

  handleCriteriaUpdated(updatedWants) {
    this.db.currentUser.userWants = { ...updatedWants };
    this.refreshRankings();
    if (this.activeTab === 'explore') this.renderExplore(document.getElementById('main-center-view'));
    this.updateDesktopPanels();
    if (window.liveConsole) {
      window.liveConsole.log('ML', 'BilateralRanker', 'Re-ranked candidates after preferences update', { topCandidate: this.rankedCandidates[0]?.tenant?.name });
    }
  }

  switchTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.tab === tab));
    const screen = document.querySelector('.phone-screen');
    if (screen) screen.classList.toggle('explore-active', tab === 'explore');
    const nav = document.getElementById('bottom-nav');
    if (nav) nav.classList.remove('nav-hidden');

    const mainCenter = document.getElementById('main-center-view');
    if (!mainCenter) return;
    mainCenter.classList.toggle('explore-mode', tab === 'explore');

    if (tab === 'explore') {
      this.renderExplore(mainCenter);
      this.syncListings();
    }
    else if (tab === 'chats') this.chatListView.renderTo(mainCenter);
    else if (tab === 'vacation') this.vacationView.renderTo(mainCenter);
    else if (tab === 'my-profile') this.myProfileView.renderTo(mainCenter);
    else if (tab === 'admin') this.adminDashboard.renderTo(mainCenter);
  }

  updateDesktopPanels() {
    const wants = this.db.currentUser.userWants || {};
    const left = document.getElementById('desktop-dna-chips');
    const right = document.getElementById('desktop-insights-content');
    if (left) {
      const row = (label, value) => value ? `<div class="pref-form-row"><span class="pref-form-label">${label}</span><span class="pref-form-value">${value}</span></div>` : '';
      left.innerHTML = `
        <div class="preferences-form-table" style="font-size:12px;">
          ${row('Moving to', wants.pinLabel ? `${wants.pinLabel}${wants.targetCity ? `, ${wants.targetCity}` : ''}` : wants.targetCity)}
          ${row('Search radius', wants.pin ? `${wants.radiusKm} km` : '')}
          ${row('Configuration', wants.bhk)}
          ${row('Max budget', wants.maxRent ? `₹${Number(wants.maxRent).toLocaleString('en-IN')}/mo` : '')}
          ${row('Move-in', wants.moveInDate)}
          ${row('Pets', wants.petFriendly ? 'Yes' : '')}
          ${row('Parking', wants.parkingNeeded ? 'Car parking' : '')}
        </div>`;
    }
    if (right && this.rankedCandidates && this.rankedCandidates.length > 0) {
      const top = this.deckCandidates()[0] || this.rankedCandidates[0];
      right.innerHTML = `
        <div style="background:#f0fdfa; border:1px solid #ccfbf1; border-radius:16px; padding:16px; margin-bottom:14px;">
          <div style="font-family:var(--font-heading); font-size:13px; font-weight:800; color:#0f766e; margin-bottom:8px;">Top swap candidate</div>
          <div style="font-size:14px; color:#1e293b; font-weight:700;">${top.tenant.name} (${top.userHas.locality}, ${top.userHas.city})</div>
          <div style="font-size:12px; color:#64748b; margin-top:3px;">Rent: ₹${Number(top.userHas.rent).toLocaleString('en-IN')}/mo · ${top.userHas.bhk}</div>
        </div>
        ${renderRequirementsList(top.matchResult.requirements)}`;
    }
  }

  logEvent(eventType, source, payload) {
    fetch(`${getApiBase()}/api/events/log`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, source, payload })
    }).catch(() => {});
  }

  updateClock() {
    const clockEl = document.getElementById('android-clock-time');
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }
}

// Uploaded photos are stored as /uploads/... paths on the backend
const absoluteUrl = (u) => (typeof u === 'string' && u.startsWith('/uploads/') ? `${getApiBase()}${u}` : u);

// Adapt a flat /api/properties row into the { userHas, userWants, tenant } shape
// expected by BilateralMatchEngine and CardDeck
function toSwapCandidate(p) {
  const wants = p.ownerWants || {};
  return {
    id: p.id,
    ownerId: p.user_id,
    userHas: {
      ...p,
      photos: (p.photos || []).map(absoluteUrl),
      subLocality: p.sub_locality,
      furnitureAvailable: p.furniture || [],
      availableFrom: p.available_from || wants.moveInDate
    },
    userWants: { targetCity: '', maxRent: 0, ...wants },
    tenant: {
      name: p.owner_name || 'Verified Swapper',
      avatar: p.owner_avatar,
      role: p.owner_role || '',
      swapRole: p.owner_swap_role || 'tenant',
      relocationReason: wants.targetCity ? `Relocating from ${p.city} to ${wants.targetCity}` : `Relocating out of ${p.city}`
    }
  };
}

// Bootstrap application on DOM load
window.addEventListener('DOMContentLoaded', async () => {
  installSecureFetch();
  installKeyboardAvoidance();

  let initialProperties = [];
  try {
    const res = await fetch(`${getApiBase()}/api/properties`);
    if (res.ok) {
      const data = await res.json();
      initialProperties = (data.properties || []).map(toSwapCandidate);
    }
  } catch (err) {
    console.warn('Backend API not reachable at bootstrap, continuing without listings:', err);
  }

  const db = {
    currentUser: null,
    swapCandidates: initialProperties,
    matches: []
  };

  const startApp = () => {
    window.app = new HomeSwapHomeApp(db);
    // Step-by-step tutorial, then invite the user to verify their profile
    new TutorialOverlay({ onDone: () => window.app.openKyc() }).show();
  };

  // Returning user on this device: reopen their account instead of onboarding again
  const savedId = loadSession();
  if (savedId) {
    try {
      const res = await fetch(`${getApiBase()}/api/users/${encodeURIComponent(savedId)}`);
      if (res.ok) {
        const { profile } = await res.json();
        if (profile.userHas) {
          profile.userHas.photos = profile.userHas.photos.map(p => ({ ...p, url: absoluteUrl(p.url) }));
          profile.role = profile.swapRole === 'owner' ? 'Owner' : 'Tenant';
          db.currentUser = profile;
          window.app = new HomeSwapHomeApp(db);
          return;
        }
      }
      clearSession();
    } catch {
      // Backend unreachable: fall through to onboarding
    }
  }

  try {
    new OnboardingModal(db, startApp).show();
  } catch (err) {
    console.error('Onboarding could not start, launching the app directly:', err);
    startApp();
  }
});
