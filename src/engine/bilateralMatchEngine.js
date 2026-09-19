// Bilateral ML Match Engine (UserHas ⇄ UserWants)
//
// Each direction is scored 0-100 from graded components, so candidates are ranked by
// how well they fit, not by a handful of pass/fail buckets:
//   location 35 · rent 25 · home & lifestyle 25 · furniture & timing 15
// The bilateral score (geometric mean of both directions) stays internal: it ranks the
// deck and decides mutual matches. The UI only shows the per-requirement checklist.

import { formatDate } from './listingRules.js';

const DAY_MS = 86400000;

// Great-circle distance in km between two lat/lng points
export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

export class BilateralMatchEngine {
  constructor(database) {
    this.db = database;
  }

  /**
   * Evaluate bilateral match between currentUser and a candidate
   */
  evaluateBilateralMatch(currentUser, candidate) {
    // 1. FORWARD: how well the candidate's house fulfils the current user's wants
    const forward = this._calculateUnilateralScore(currentUser.userWants || {}, candidate.userHas || {}, currentUser.userHas || {});

    // 2. REVERSE: how well the current user's house fulfils the candidate's wants
    const reverse = this._calculateUnilateralScore(candidate.userWants || {}, currentUser.userHas || {}, candidate.userHas || {});

    // 3. BILATERAL: geometric mean, so a swap only ranks high when both sides benefit
    const bilateralScore = Math.min(99, Math.round(Math.sqrt(forward.totalScore * reverse.totalScore)));

    return {
      bilateralScore,
      forwardScore: forward.totalScore,
      reverseScore: reverse.totalScore,
      requirements: forward.requirements,
      theirRequirements: reverse.requirements,
      fulfilledTicks: forward.requirements.filter(r => r.met),
      unfulfilledCriteria: forward.requirements.filter(r => !r.met),
      breakdown: {
        locationFit: Math.round((forward.breakdown.location + reverse.breakdown.location) / 2),
        rentParity: Math.round((forward.breakdown.rent + reverse.breakdown.rent) / 2),
        vibeRules: Math.round((forward.breakdown.vibe + reverse.breakdown.vibe) / 2),
        furnitureTiming: Math.round((forward.breakdown.timing + reverse.breakdown.timing) / 2)
      },
      distanceKm: forward.distanceKm,
      withinRadius: forward.distanceKm == null ? null : forward.distanceKm <= Number(currentUser.userWants?.radiusKm),
      whyMatch: this._generateExplainabilitySummary(currentUser, candidate, forward, reverse)
    };
  }

  /**
   * Rank and sort all candidates by bilateral probability score
   */
  getRankedCandidates(currentUser, candidates) {
    return candidates
      .map(candidate => ({
        ...candidate,
        matchResult: this.evaluateBilateralMatch(currentUser, candidate)
      }))
      .sort((a, b) => b.matchResult.bilateralScore - a.matchResult.bilateralScore);
  }

  /**
   * Score one direction: `wants` of one side against `has` of the other side.
   * `ownHas` is the wanting side's current home, used for rent parity.
   * Unstated wants get neutral credit and are not listed as requirements.
   */
  _calculateUnilateralScore(wants, has, ownHas = {}) {
    const requirements = [];
    const breakdown = { location: 0, rent: 0, vibe: 0, timing: 0 };
    const vibe = has.vibe || {};
    const lc = (v) => String(v || '').toLowerCase();
    const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

    // A. Location (max 35)
    // With a map pin, distance from the pin decides location fit; otherwise city 22 + locality 13
    const pin = wants.pin;
    const hasCoords = Number.isFinite(Number(has.lat)) && Number.isFinite(Number(has.lng));
    const usePin = !!pin && hasCoords && Number(wants.radiusKm) > 0;
    let distanceKm = null;
    if (usePin) {
      distanceKm = haversineKm(pin.lat, pin.lng, Number(has.lat), Number(has.lng));
      const radius = Number(wants.radiusKm);
      const within = distanceKm <= radius;
      breakdown.location = within
        ? 35 - 12 * (distanceKm / radius)
        : Math.max(0, 18 * (1 - (distanceKm - radius) / (2 * radius)));
      const km = distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm);
      requirements.push({ key: 'distance', category: 'location', label: within ? `${km} km from your pin (within ${radius} km)` : `${km} km from your pin (outside ${radius} km)`, met: within });
    }

    const cityMatches = !!wants.targetCity && lc(wants.targetCity) === lc(has.city);
    if (wants.targetCity && !usePin) {
      requirements.push({ key: 'city', category: 'location', label: `Located in ${wants.targetCity}`, met: cityMatches });
    }
    if (cityMatches && !usePin) breakdown.location += 22;

    const localities = wants.preferredLocalities || [];
    if (usePin) {
      // Pin already scored location; preferred localities only add a tick
      if (localities.length > 0) {
        const localityMatch = localities.some(loc => lc(has.locality).includes(lc(loc)) || lc(has.subLocality).includes(lc(loc)));
        requirements.push({ key: 'locality', category: 'location', label: `In ${localities.join(' / ')}`, met: localityMatch });
      }
    } else if (localities.length > 0) {
      const localityMatch = cityMatches && localities.some(loc =>
        lc(has.locality).includes(lc(loc)) || lc(has.subLocality).includes(lc(loc)));
      requirements.push({ key: 'locality', category: 'location', label: `In ${localities.join(' / ')}`, met: localityMatch });
      if (localityMatch) breakdown.location += 13;
    } else if (cityMatches) {
      breakdown.location += 8;
    }

    // B. Rent (max 25): within budget scores 18-25 by parity with the wanting side's current rent
    const rent = Number(has.rent) || 0;
    const maxRent = Number(wants.maxRent) || 0;
    if (maxRent > 0 && rent > 0) {
      const tolerance = wants.rentParityTolerance || 3000;
      const ownRent = Number(ownHas.rent) || maxRent;
      const parity = Math.max(0, 1 - Math.abs(rent - ownRent) / ownRent);
      if (rent <= maxRent) {
        breakdown.rent = 18 + 7 * parity;
        requirements.push({ key: 'rent', category: 'financial', label: `Rent ${inr(rent)} within your ${inr(maxRent)} budget`, met: true });
      } else if (rent <= maxRent + tolerance) {
        breakdown.rent = 8 + 10 * (1 - (rent - maxRent) / tolerance);
        requirements.push({ key: 'rent', category: 'financial', label: `Rent ${inr(rent)}, ${inr(rent - maxRent)} over your budget`, met: false });
      } else {
        breakdown.rent = Math.max(0, 8 - (rent - maxRent - tolerance) / 1000);
        requirements.push({ key: 'rent', category: 'financial', label: `Rent ${inr(rent)}, above your ${inr(maxRent)} budget`, met: false });
      }
    } else {
      breakdown.rent = 15;
    }

    // C. Home & lifestyle (max 25): BHK 7, pets 6, food 4, parking 4, quiet 4
    if (wants.bhk) {
      const wantBeds = parseInt(wants.bhk, 10);
      const hasBeds = parseInt(has.bhk, 10);
      const exact = lc(wants.bhk) === lc(has.bhk);
      breakdown.vibe += exact ? 7 : (Math.abs(wantBeds - hasBeds) === 1 ? 3 : 0);
      requirements.push({ key: 'bhk', category: 'vibe', label: exact ? `${has.bhk} as wanted` : `${has.bhk || 'Size unknown'} (you want ${wants.bhk})`, met: exact });
    } else {
      breakdown.vibe += 5;
    }

    if (wants.petFriendly) {
      const ok = !!vibe.petFriendly;
      breakdown.vibe += ok ? 6 : 0;
      requirements.push({ key: 'pets', category: 'vibe', label: ok ? 'Pets allowed' : 'Pets not allowed', met: ok });
    } else {
      breakdown.vibe += 6;
    }

    if (wants.foodPreference) {
      const want = lc(wants.foodPreference);
      const houseFood = lc(vibe.foodPreference);
      const ok = want.includes('pure veg')
        ? houseFood.includes('veg') && !houseFood.includes('non-veg')
        : !houseFood.includes('pure veg');
      breakdown.vibe += ok ? 4 : 0;
      requirements.push({ key: 'food', category: 'vibe', label: ok ? `${wants.foodPreference} food allowed` : `Food rule: ${vibe.foodPreference || 'unknown'}`, met: ok });
    } else {
      breakdown.vibe += 4;
    }

    if (wants.parkingNeeded) {
      const ok = lc(vibe.parking).includes('car');
      breakdown.vibe += ok ? 4 : 0;
      requirements.push({ key: 'parking', category: 'vibe', label: ok ? vibe.parking : 'No car parking', met: ok });
    } else {
      breakdown.vibe += 4;
    }

    if (wants.noiseLevel) {
      const ok = /quiet|wfh|calm|peaceful/.test(lc(vibe.noiseLevel)) || (has.amenities || []).some(a => /quiet|wfh/i.test(a)) ||
        /quiet|wfh|work from home|study room/.test(lc(has.description));
      breakdown.vibe += ok ? 4 : 0;
      requirements.push({ key: 'quiet', category: 'vibe', label: ok ? 'Quiet, WFH friendly' : 'Not listed as quiet', met: ok });
    } else {
      breakdown.vibe += 4;
    }

    // Custom requirements from plain English (e.g. Parking: EV Charger), checked against the
    // home's amenities, rules, furniture and description
    const normalise = (t) => lc(t).replace(/work[\s-]*from[\s-]*home/g, 'wfh');
    const haystack = normalise([...(has.amenities || []), ...Object.values(vibe), ...(has.furnitureAvailable || []), has.title, has.description].join(' | '));
    const stem = (w) => (w.length >= 6 ? w.slice(0, 5) : w);
    const GENERIC = new Set(['and', 'the', 'with', 'for', 'a', 'an', 'of', 'in', 'to', 'need', 'needs', 'must', 'have', 'has', 'should', 'room', 'rooms',
      'space', 'area', 'amenity', 'amenities', 'feature', 'features', 'requirement', 'requirements', 'other', 'home', 'house', 'flat']);
    (wants.standardRequirements || []).forEach(r => {
      // Most of the meaningful words (from category and value) must appear in the listing
      const words = [...new Set(normalise(`${r.category} ${r.value}`).split(/[^a-z0-9]+/).filter(w => w.length >= 2 && !GENERIC.has(w)))];
      if (!words.length) return;
      const hits = words.filter(w => haystack.includes(stem(w))).length;
      const ok = haystack.includes(normalise(r.value)) || hits / words.length >= 0.6;
      if (ok) breakdown.vibe += 2;
      requirements.push({ key: `custom-${lc(r.category)}`, category: 'custom', label: `${r.category}: ${r.value}`, met: ok });
    });
    breakdown.vibe = Math.min(25, breakdown.vibe);

    // D. Furniture & timing (max 15): furnishing 6, furniture swap 4, move-in 5
    if (wants.furnishing) {
      const ok = lc(has.furnishing) === lc(wants.furnishing);
      breakdown.timing += ok ? 6 : 2;
      requirements.push({ key: 'furnishing', category: 'timing', label: ok ? `${has.furnishing}` : `${has.furnishing || 'Furnishing unknown'} (you want ${wants.furnishing})`, met: ok });
    } else {
      breakdown.timing += 4;
    }

    if (wants.willingToSwapFurniture) {
      const ok = (has.furnitureAvailable || []).length > 0;
      breakdown.timing += ok ? 4 : 0;
      requirements.push({ key: 'furniture_swap', category: 'timing', label: ok ? 'Furniture available to swap' : 'No furniture to swap', met: ok });
    } else {
      breakdown.timing += 2;
    }

    const wantDate = Date.parse(wants.moveInDate);
    const hasDate = Date.parse(has.availableFrom);
    if (!Number.isNaN(wantDate) && !Number.isNaN(hasDate)) {
      const days = Math.abs(hasDate - wantDate) / DAY_MS;
      breakdown.timing += days <= 7 ? 5 : days <= 30 ? 3 : 1;
      requirements.push({ key: 'move_in', category: 'timing', label: `Available from ${formatDate(has.availableFrom)}`, met: days <= 15 });
    } else {
      breakdown.timing += 3;
    }

    breakdown.rent = Math.round(breakdown.rent);
    breakdown.location = Math.round(breakdown.location);
    const totalScore = Math.round(breakdown.location + breakdown.rent + breakdown.vibe + breakdown.timing);
    return { totalScore, breakdown, requirements, distanceKm };
  }

  /**
   * Plain-language summary. No scores or percentages: those stay internal.
   */
  _generateExplainabilitySummary(currentUser, candidate, forward, reverse) {
    const candName = (candidate.tenant?.name || 'This tenant').split(' ')[0];
    const met = forward.requirements.filter(r => r.met).length;
    const total = forward.requirements.length;
    const theirMet = reverse.requirements.filter(r => r.met).length;
    const theirTotal = reverse.requirements.length;
    const yourPlace = currentUser.userHas?.locality || currentUser.userHas?.city || 'your';
    const theirs = `${candName}'s ${candidate.userHas?.locality || ''} flat`.replace(/\s+flat/, ' flat');
    const forwardText = total > 0 ? `${theirs} meets ${met} of your ${total} requirements` : `${theirs} is open for a swap`;
    const reverseText = theirTotal > 0
      ? `your ${yourPlace} flat meets ${theirMet} of ${candName}'s ${theirTotal} requirements`
      : `${candName} has not listed requirements yet`;
    return `${forwardText}, and ${reverseText}.`;
  }
}
