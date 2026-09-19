// Conversational requirement collector for onboarding.
// Gemini extracts what the user says, the geocoder confirms places, and it asks for the
// remaining required details one at a time: location, budget, BHK, move-in date, then extras.

import { extractHousingPreferences } from './naturalLanguageProcessor.js';
import { parseMoveInDate, formatDate } from './listingRules.js';

const REQUIRED = ['location', 'budget', 'bhk', 'moveIn'];

const QUESTIONS = {
  location: 'Where are you moving to? Name an area or landmark, or drop a pin on the map below.',
  budget: 'What is your monthly rent budget? For example, 40k.',
  bhk: 'How many bedrooms do you need: 1, 2 or 3 BHK?',
  moveIn: 'When do you want to move in? For example, 1 November or next month.',
  extras: 'Anything else that matters? Pets, veg-only, car parking, fully furnished or a quiet place for WFH. Or say no.'
};

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export class WantsConversation {
  /**
   * @param {object} opts
   * @param {(q: string) => Promise<Array>} opts.geocode  resolves a place text to [{lat,lng,city,locality,displayName}]
   * @param {object} [opts.initialWants]
   */
  constructor({ geocode, extract, initialWants = {} }) {
    this.geocode = geocode;
    // extract(text, pendingSlot) => structured wants (Gemini on the backend, rules as fallback)
    this.extract = extract || (async (text) => extractHousingPreferences(text));
    this.wants = { radiusKm: 5, ...initialWants };
    this.extrasAsked = false;
    this.pending = 'location';
  }

  get missing() {
    return REQUIRED.filter(slot => !this._has(slot));
  }

  get isComplete() {
    return this.missing.length === 0;
  }

  _has(slot) {
    const w = this.wants;
    if (slot === 'location') return !!w.pin;
    if (slot === 'budget') return Number(w.maxRent) > 0;
    if (slot === 'bhk') return !!w.bhk;
    if (slot === 'moveIn') return !!w.moveInDate;
    return false;
  }

  opening() {
    this.pending = 'location';
    return `Hi! Tell me what you are looking for in plain English, and I will ask for anything missing. ${QUESTIONS.location}`;
  }

  /**
   * Handle one user message. Returns { replies: string[], pinChanged: boolean }
   */
  async handle(text) {
    const replies = [];
    let pinChanged = false;
    const trimmed = String(text || '').trim();
    if (!trimmed) return { replies, pinChanged };

    const asked = this.pending;
    let extracted = {};
    try {
      extracted = await this.extract(trimmed, asked);
    } catch {
      extracted = extractHousingPreferences(trimmed);
    }
    // Short answers the extractor may miss
    if (!extracted.moveInDate && asked === 'moveIn') {
      const d = parseMoveInDate(trimmed);
      if (d) extracted.moveInDate = d;
    }

    // Location: only trust a place once the map search confirms it
    let locationFailed = false;
    if (extracted.placeIsVague) {
      replies.push(extracted.clarifyQuestion || `I am not sure where "${trimmed}" is. Could you name a nearby area or landmark, or drop a pin on the map below?`);
      locationFailed = true;
    } else {
      const query = extracted.placeQuery || (extracted.preferredLocalities && extracted.preferredLocalities[0]
        ? `${extracted.preferredLocalities[0]}, ${extracted.targetCity || ''}` : (!this.wants.pin && extracted.targetCity) || '');
      if (query) {
        let places = [];
        try {
          places = await this.geocode(query);
        } catch {
          places = null;
        }
        if (places && places.length > 0) {
          const p = places[0];
          this.setPin(p.lat, p.lng, p);
          pinChanged = true;
          replies.push(`I found ${p.displayName.split(',').slice(0, 3).join(',')}. I have dropped a pin there. Drag it or change the range on the map if needed.`);
        } else {
          locationFailed = true;
          replies.push(places === null
            ? `I could not reach the map service to check "${query}". Please drop a pin on the map below instead.`
            : `I could not find "${query}" on the map. Could you name a nearby area or landmark, or drop a pin on the map below?`);
        }
      }
    }

    const { placeQuery, placeIsVague, clarifyQuestion, saidNoMore, targetCity, preferredLocalities, standardRequirements, ...rest } = extracted;
    Object.assign(this.wants, rest);
    if (Array.isArray(standardRequirements) && standardRequirements.length) {
      const current = this.wants.standardRequirements || [];
      const keyOf = (r) => `${r.category}`.toLowerCase();
      this.wants.standardRequirements = [...current.filter(r => !standardRequirements.some(n => keyOf(n) === keyOf(r))), ...standardRequirements];
    }
    if (asked === 'extras') this.extrasAsked = true;

    const next = this._nextPrompt(extracted);
    // A failed location message already asks for the location; do not ask twice
    if (!(locationFailed && next === QUESTIONS.location)) replies.push(next);
    return { replies, pinChanged };
  }

  /**
   * Pin set from the map or the geocoder
   */
  setPin(lat, lng, place = {}) {
    this.wants.pin = { lat: Number(lat), lng: Number(lng) };
    if (place.city) this.wants.targetCity = place.city;
    if (place.locality) this.wants.pinLabel = place.locality;
    if (place.displayName) this.wants.pinAddress = place.displayName;
  }

  setRadius(km) {
    this.wants.radiusKm = Number(km);
  }

  /**
   * After the user moves the pin on the map
   */
  afterMapPin(wasMissing) {
    // Moving an existing pin just updates the search area; only a first pin continues the conversation
    if (!wasMissing) return null;
    const label = this.wants.pinLabel || this.wants.targetCity || 'your pin';
    return `Got it: homes within ${this.wants.radiusKm} km of ${label}. ${this._nextPrompt({})}`;
  }

  _nextPrompt(justSaid) {
    const noted = [];
    if (justSaid.maxRent) noted.push(`budget ${inr(justSaid.maxRent)}`);
    if (justSaid.bhk) noted.push(justSaid.bhk);
    if (justSaid.moveInDate) noted.push(`move-in ${formatDate(justSaid.moveInDate)}`);
    (justSaid.standardRequirements || []).forEach(r => noted.push(`${r.category}: ${r.value}`));
    const prefix = noted.length ? `Noted: ${noted.join(', ')}. ` : '';

    const next = this.missing[0];
    if (next) {
      this.pending = next;
      return prefix + QUESTIONS[next];
    }
    if (!this.extrasAsked) {
      this.pending = 'extras';
      this.extrasAsked = true;
      return prefix + QUESTIONS.extras;
    }
    this.pending = null;
    return `${prefix}All set. Tap Finish to see your swap matches.`;
  }
}
