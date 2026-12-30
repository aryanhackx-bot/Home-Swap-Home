// Vacation Swap tab: premium short-stay home swaps (under construction).
// A plane circles a globe each time the tab opens.

export class VacationView {
  constructor({ onPlans = () => {} } = {}) {
    this.onPlans = onPlans;
  }

  renderTo(container) {
    container.innerHTML = `
      <div class="vacation-view">
        <div class="vacation-globe" aria-hidden="true">
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="58" fill="#e0f2f1" stroke="#0f766e" stroke-width="2"/>
            <ellipse cx="100" cy="100" rx="24" ry="58" fill="none" stroke="#0f766e" stroke-width="1.5"/>
            <ellipse cx="100" cy="100" rx="46" ry="58" fill="none" stroke="#0f766e" stroke-width="1" opacity="0.6"/>
            <line x1="42" y1="100" x2="158" y2="100" stroke="#0f766e" stroke-width="1.5"/>
            <path d="M50 72h100M50 128h100" stroke="#0f766e" stroke-width="1" opacity="0.6"/>
            <circle cx="100" cy="100" r="82" fill="none" stroke="#fd3752" stroke-width="1.5" stroke-dasharray="3 7" opacity="0.7"/>
          </svg>
          <div class="vacation-orbit">
            <svg class="vacation-plane" viewBox="0 0 24 24" width="30" height="30" fill="#fd3752"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
          </div>
        </div>
        <div class="vacation-kicker-pill">Premium · Coming soon</div>
        <h2 class="vacation-title">Vacation Swap</h2>
        <p class="vacation-text">Swap homes for a few days, free. Stay in someone's home in Goa, Manali or Lisbon while they stay in yours, like Airbnb but without paying rent.</p>
        <ul class="vacation-points">
          <li>Short stays of a few days, in India and abroad</li>
          <li>Only Home-Swap-Home-verified homes and hosts</li>
          <li>Included in Swap Elite</li>
        </ul>
        <button type="button" class="secondary-pill-btn vacation-plans-btn">See Swap Elite</button>
        <div class="vacation-construction">This feature is under construction. We will let you know when it opens.</div>
      </div>
    `;
    container.querySelector('.vacation-plans-btn').addEventListener('click', () => this.onPlans());
    // Restart the flight each time the tab is opened
    const orbit = container.querySelector('.vacation-orbit');
    orbit.style.animation = 'none';
    void orbit.offsetWidth;
    orbit.style.animation = '';
  }
}
