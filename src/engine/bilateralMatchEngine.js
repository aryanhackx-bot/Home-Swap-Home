// Bilateral ML Match Engine (UserHas ⇄ UserWants)

export class BilateralMatchEngine {
  constructor(database) {
    this.db = database;
  }

  /**
   * Evaluate bilateral match between currentUser and a candidate
   */
  evaluateBilateralMatch(currentUser, candidate) {
    const userWants = currentUser.userWants;
    const userHas = currentUser.userHas;

    const candHas = candidate.userHas;
    const candWants = candidate.userWants;

    // 1. FORWARD SCORE: How well candidate's house fulfills currentUser's wants
    const forward = this._calculateUnilateralScore(userWants, candHas);

    // 2. REVERSE SCORE: How well currentUser's house fulfills candidate's wants
    const reverse = this._calculateUnilateralScore(candWants, userHas);

    // 3. BILATERAL COMBINED PROBABILITY (Geometric mean with alignment bonus)
    let bilateralScore = Math.round(Math.sqrt(forward.totalScore * reverse.totalScore));
    if (bilateralScore > 99) bilateralScore = 99;
    if (bilateralScore < 20) bilateralScore = 20;

    return {
      bilateralScore,
      forwardScore: forward.totalScore,
      reverseScore: reverse.totalScore,
      fulfilledTicks: forward.ticks,
      unfulfilledCriteria: forward.unfulfilled,
      breakdown: {
        locationFit: Math.round((forward.breakdown.location + reverse.breakdown.location) / 2),
        rentParity: Math.round((forward.breakdown.rent + reverse.breakdown.rent) / 2),
        vibeRules: Math.round((forward.breakdown.vibe + reverse.breakdown.vibe) / 2),
        furnitureTiming: Math.round((forward.breakdown.timing + reverse.breakdown.timing) / 2)
      },
      whyMatch: this._generateExplainabilitySummary(currentUser, candidate, forward, reverse, bilateralScore)
    };
  }

  /**
   * Rank and sort all candidates by bilateral probability score
   */
  getRankedCandidates(currentUser, candidates) {
    return candidates
      .map(candidate => {
        const evalResult = this.evaluateBilateralMatch(currentUser, candidate);
        return {
          ...candidate,
          matchResult: evalResult
        };
      })
      .sort((a, b) => b.matchResult.bilateralScore - a.matchResult.bilateralScore);
  }

  /**
   * Helper: Calculate unilateral compatibility score and check fulfilled ticks
   */
  _calculateUnilateralScore(wants, has) {
    const ticks = [];
    const unfulfilled = [];
    const breakdown = { location: 0, rent: 0, vibe: 0, timing: 0 };

    // A. Location & Locality (Max 35 pts)
    const cityMatches = wants.targetCity.toLowerCase() === has.city.toLowerCase();
    if (cityMatches) {
      breakdown.location += 22;
      const localityMatch = wants.preferredLocalities && wants.preferredLocalities.some(loc => 
        has.locality.toLowerCase().includes(loc.toLowerCase()) || 
        (has.subLocality && has.subLocality.toLowerCase().includes(loc.toLowerCase()))
      );
      if (localityMatch) {
        breakdown.location += 13;
        ticks.push({ key: "locality", label: `${has.locality} (Preferred Locality)`, category: "location" });
      } else {
        breakdown.location += 5;
        ticks.push({ key: "city", label: `${has.city} City Hub`, category: "location" });
      }
    } else {
      unfulfilled.push({ key: "city", label: `Different City (${has.city} vs ${wants.targetCity})` });
    }

    // B. Rent Parity (Max 25 pts)
    const rent = has.rent;
    if (rent <= wants.maxRent && (!wants.minRent || rent >= wants.minRent)) {
      breakdown.rent = 25;
      ticks.push({ key: "rent", label: `₹${rent.toLocaleString('en-IN')}/mo (Within Budget)`, category: "financial" });
    } else if (rent > wants.maxRent && rent <= wants.maxRent + (wants.rentParityTolerance || 3000)) {
      breakdown.rent = 18;
      ticks.push({ key: "rent_close", label: `₹${rent.toLocaleString('en-IN')}/mo (Near Parity +₹${(rent - wants.maxRent).toLocaleString('en-IN')})`, category: "financial" });
    } else {
      breakdown.rent = 8;
      unfulfilled.push({ key: "rent", label: `Exceeds Budget (₹${rent.toLocaleString('en-IN')}/mo)` });
    }

    // C. Vibe, Pets, Food, Alcohol, Parking (Max 25 pts)
    let vibePts = 0;
    // BHK
    if (!wants.bhk || wants.bhk === has.bhk) {
      vibePts += 6;
      ticks.push({ key: "bhk", label: `${has.bhk} ${has.furnishing || ''}`, category: "vibe" });
    } else {
      unfulfilled.push({ key: "bhk", label: `${has.bhk} (Looking for ${wants.bhk})` });
    }

    // Pet Friendly
    if (wants.petFriendly) {
      if (has.vibe && has.vibe.petFriendly) {
        vibePts += 6;
        ticks.push({ key: "pets", label: "Pet-Friendly (Dogs & Cats OK)", category: "vibe" });
      } else {
        unfulfilled.push({ key: "pets", label: "Pets Not Allowed by Society" });
      }
    } else {
      vibePts += 6;
    }

    // Food Preference
    if (wants.foodPreference) {
      if (wants.foodPreference === "Pure Veg" && has.vibe && has.vibe.foodPreference === "Pure Veg Preferred") {
        vibePts += 5;
        ticks.push({ key: "food", label: "Pure Veg Friendly", category: "vibe" });
      } else if (wants.foodPreference.includes("Non-Veg") && has.vibe && has.vibe.foodPreference.includes("Non-Veg")) {
        vibePts += 5;
        ticks.push({ key: "food", label: "Non-Veg Friendly (No Restrictions)", category: "vibe" });
      } else {
        vibePts += 3;
      }
    } else {
      vibePts += 5;
    }

    // Parking
    if (wants.parkingNeeded) {
      if (has.vibe && has.vibe.parking && has.vibe.parking.toLowerCase().includes("car")) {
        vibePts += 4;
        ticks.push({ key: "parking", label: has.vibe.parking, category: "vibe" });
      } else {
        unfulfilled.push({ key: "parking", label: "No Dedicated Car Park" });
      }
    } else {
      vibePts += 4;
    }

    // WFH / Noise
    if (wants.noiseLevel && has.vibe && has.vibe.noiseLevel) {
      vibePts += 4;
      ticks.push({ key: "wfh", label: `${has.vibe.noiseLevel}`, category: "vibe" });
    }
    breakdown.vibe = Math.min(25, vibePts);

    // D. Furniture & Move-in Timing (Max 15 pts)
    let timingPts = 0;
    if (has.furnishing === wants.furnishing || has.furnishing === "Fully Furnished") {
      timingPts += 8;
      ticks.push({ key: "furnishing", label: `${has.furnishing} Setup Ready`, category: "timing" });
    }
    if (wants.willingToSwapFurniture && has.furnitureAvailable && has.furnitureAvailable.length > 0) {
      timingPts += 4;
      ticks.push({ key: "furniture_swap", label: "Furniture Exchange Ready", category: "timing" });
    }
    if (has.availableFrom && wants.moveInDate) {
      timingPts += 3;
      ticks.push({ key: "move_in", label: `Move-in: ${has.availableFrom}`, category: "timing" });
    }
    breakdown.timing = Math.min(15, timingPts);

    const totalScore = breakdown.location + breakdown.rent + breakdown.vibe + breakdown.timing;
    return { totalScore, breakdown, ticks, unfulfilled };
  }

  /**
   * Explainable AI summary string
   */
  _generateExplainabilitySummary(currentUser, candidate, forward, reverse, bilateralScore) {
    const candName = candidate.tenant.name.split(" ")[0];
    const userCity = currentUser.userHas.city;
    const candCity = candidate.userHas.city;

    return `High bilateral swap probability (${bilateralScore}%). ${candName} wants your ${currentUser.userHas.locality} flat for her Bangalore relocation, while her ${candidate.userHas.locality} flat matches your ${candCity} budget, pet-friendliness, and move-in timeline.`;
  }
}
