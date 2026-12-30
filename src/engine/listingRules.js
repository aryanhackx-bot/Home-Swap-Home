// Listing rules shared by onboarding and My Profile

export const MIN_PHOTOS = 4;
export const MAX_VIDEO_MB = 100;

/**
 * Photo limits by configuration: at least 4 photos for every home,
 * up to 8 photos for 1-2 BHK, and 2 more per extra bedroom after that.
 */
export function photoLimits(bhk) {
  const beds = parseInt(bhk, 10) || 1;
  return { min: MIN_PHOTOS, max: beds <= 2 ? 8 : 8 + 2 * (beds - 2) };
}

// Card sections the owner can reorder. Photos always stay on top and are not listed here.
export const CARD_SECTIONS = [
  { key: 'about', label: 'About the home' },
  { key: 'vibe', label: 'House rules & vibe' },
  { key: 'furniture', label: 'Furniture for swap' },
  { key: 'person', label: 'About me' },
  { key: 'amenities', label: 'Society amenities' }
];

export const DEFAULT_SECTION_ORDER = CARD_SECTIONS.map(s => s.key);

export function normalizeSectionOrder(order) {
  const valid = (order || []).filter(k => DEFAULT_SECTION_ORDER.includes(k));
  return [...valid, ...DEFAULT_SECTION_ORDER.filter(k => !valid.includes(k))];
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * Parse a move-in date from free text. Returns an ISO date (YYYY-MM-DD) or null.
 * Understands "1 November", "Nov 15", "15/11/2026", "next month", "asap".
 */
export function parseMoveInDate(text, today = new Date()) {
  const lower = String(text || '').toLowerCase();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const future = (y, m, d) => {
    let date = new Date(y, m, d);
    if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) date = new Date(y + 1, m, d);
    return date;
  };

  if (/\b(asap|immediately|right away|as soon as possible)\b/.test(lower)) {
    return iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7));
  }
  if (/\bnext month\b/.test(lower)) return iso(new Date(today.getFullYear(), today.getMonth() + 1, 1));

  const numeric = lower.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/);
  if (numeric) {
    const d = parseInt(numeric[1], 10);
    const m = parseInt(numeric[2], 10) - 1;
    let y = numeric[3] ? parseInt(numeric[3], 10) : today.getFullYear();
    if (y < 100) y += 2000;
    if (m >= 0 && m < 12 && d >= 1 && d <= 31) return iso(numeric[3] ? new Date(y, m, d) : future(y, m, d));
  }

  const monthIdx = MONTHS.findIndex(mon => new RegExp(`\\b${mon}[a-z]*\\b`).test(lower));
  if (monthIdx >= 0) {
    const day = lower.match(new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${MONTHS[monthIdx]}|${MONTHS[monthIdx]}[a-z]*\\s+(\\d{1,2})\\b`));
    const d = day ? parseInt(day[1] || day[2], 10) : 1;
    return iso(future(today.getFullYear(), monthIdx, d));
  }
  return null;
}

export function formatDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
