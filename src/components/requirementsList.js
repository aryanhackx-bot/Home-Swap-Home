// Per-requirement checklist: a tick for each requirement the home fulfils, a muted cross otherwise.
// Match scores stay internal to the ranking engine and are never shown here.

const TICK = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const CROSS = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

export function renderRequirementsList(requirements = [], emptyText = 'No requirements set yet. Add them in Swap DNA.') {
  if (requirements.length === 0) {
    return `<div class="req-empty">${emptyText}</div>`;
  }
  // Fulfilled first, so the strongest reasons read top-down
  const ordered = [...requirements.filter(r => r.met), ...requirements.filter(r => !r.met)];
  return `
    <ul class="req-checklist">
      ${ordered.map(r => `
        <li class="req-check-row ${r.met ? 'is-met' : 'is-unmet'}">
          <span class="req-check-icon">${r.met ? TICK : CROSS}</span>
          <span class="req-check-label">${r.label}</span>
          <span class="visually-hidden">${r.met ? 'fulfilled' : 'not fulfilled'}</span>
        </li>
      `).join('')}
    </ul>
  `;
}
