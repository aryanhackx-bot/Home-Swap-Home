// Natural Language Query Engine for NoBroker Swap

export class NaturalLanguageProcessor {
  constructor(database) {
    this.db = database;
    this.conversationHistory = [];
    this.extractedPayload = { ...database.currentUser.userWants };
  }

  /**
   * Process a message from the user during onboarding
   * Returns: { reply: string, isComplete: boolean, structuredPayload: object, followUpQuestion?: string }
   */
  processOnboardingMessage(userMessage) {
    const text = userMessage.trim();
    this.conversationHistory.push({ sender: "user", text });

    const lower = text.toLowerCase();

    // 1. Entity Extraction
    // City
    if (lower.includes("pune")) this.extractedPayload.targetCity = "Pune";
    else if (lower.includes("mumbai") || lower.includes("bombay")) this.extractedPayload.targetCity = "Mumbai";
    else if (lower.includes("hyderabad")) this.extractedPayload.targetCity = "Hyderabad";
    else if (lower.includes("delhi") || lower.includes("gurgaon") || lower.includes("ncr")) this.extractedPayload.targetCity = "Delhi NCR";
    else if (lower.includes("bangalore") || lower.includes("bengaluru")) this.extractedPayload.targetCity = "Bangalore";

    // Localities in Pune
    const localities = [];
    if (lower.includes("koregaon") || lower.includes("kp")) localities.push("Koregaon Park");
    if (lower.includes("kalyani")) localities.push("Kalyani Nagar");
    if (lower.includes("viman")) localities.push("Viman Nagar");
    if (lower.includes("baner")) localities.push("Baner");
    if (lower.includes("wakad") || lower.includes("hinjewadi")) localities.push("Wakad / Hinjewadi");
    if (localities.length > 0) {
      this.extractedPayload.preferredLocalities = localities;
    }

    // BHK
    const bhkMatch = lower.match(/([1-4])\s*(bhk|bed|bedroom)/i);
    if (bhkMatch) {
      this.extractedPayload.bhk = `${bhkMatch[1]} BHK`;
    }

    // Budget / Rent
    const kMatch = lower.match(/(under|below|around|upto|within)?\s*([1-9][0-9])\s*k/i);
    const numMatch = lower.match(/₹?\s*([2-9][0-9],?[0-9]{3})/);
    if (kMatch) {
      const amt = parseInt(kMatch[2], 10) * 1000;
      this.extractedPayload.maxRent = amt;
      this.extractedPayload.minRent = amt - 8000;
    } else if (numMatch) {
      const amt = parseInt(numMatch[1].replace(/,/g, ""), 10);
      this.extractedPayload.maxRent = amt;
      this.extractedPayload.minRent = amt - 7000;
    }

    // Pets
    if (lower.includes("pet") || lower.includes("dog") || lower.includes("cat")) {
      this.extractedPayload.petFriendly = !lower.includes("no pet") && !lower.includes("not pet");
    }

    // Food
    if (lower.includes("pure veg") || lower.includes("only veg") || lower.includes("jain")) {
      this.extractedPayload.foodPreference = "Pure Veg";
    } else if (lower.includes("non veg") || lower.includes("non-veg") || lower.includes("any food")) {
      this.extractedPayload.foodPreference = "Non-Veg Friendly";
    }

    // Parking
    if (lower.includes("car park") || lower.includes("car") || lower.includes("parking")) {
      this.extractedPayload.parkingNeeded = "Covered Car Parking";
    }

    // Furniture swap
    if (lower.includes("furniture") || lower.includes("sofa") || lower.includes("bed") || lower.includes("swap furniture")) {
      this.extractedPayload.willingToSwapFurniture = true;
    }

    // Custom extracted criteria
    if (lower.includes("balcony") && !this.extractedPayload.customCriteria.includes("Spacious balcony with sunlight")) {
      this.extractedPayload.customCriteria.push("Spacious balcony with sunlight");
    }
    if ((lower.includes("wfh") || lower.includes("power backup") || lower.includes("quiet")) && 
        !this.extractedPayload.customCriteria.includes("100% DG power backup & quiet WFH environment")) {
      this.extractedPayload.customCriteria.push("100% DG power backup & quiet WFH environment");
    }

    // Determine what's missing for an ideal bilateral swap match
    let reply = "";
    let isComplete = false;

    if (!this.extractedPayload.maxRent) {
      reply = `Awesome! I've noted that you're seeking a ${this.extractedPayload.bhk || '2 BHK'} in ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities || ['Koregaon Park']).join(', ')}). What monthly rent budget (or tolerance) are you comfortable with?`;
    } else if (this.extractedPayload.willingToSwapFurniture === undefined) {
      reply = `Perfect, rent capped at ₹${this.extractedPayload.maxRent.toLocaleString('en-IN')}. Would you also be open to swapping large furniture (like sofas, dining set, or washing machine) with your swap candidate to save moving costs?`;
    } else {
      isComplete = true;
      reply = `All set! I have synthesized your swap profile for ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities || []).join(', ')}), ${this.extractedPayload.bhk}, max rent ₹${this.extractedPayload.maxRent.toLocaleString('en-IN')}, pet-friendly: ${this.extractedPayload.petFriendly ? 'Yes' : 'No'}, and furniture exchange: ${this.extractedPayload.willingToSwapFurniture ? 'Yes' : 'No'}. Transformed into your database payload!`;
    }

    this.conversationHistory.push({ sender: "assistant", text: reply });
    return {
      reply,
      isComplete,
      structuredPayload: this.extractedPayload
    };
  }

  /**
   * Process an ad-hoc natural language criteria added in Swap DNA
   */
  processExtraCriteria(nlInput) {
    const text = nlInput.trim();
    if (!text) return null;

    let normalized = text;
    // Capitalize first letter
    normalized = normalized.charAt(0).toUpperCase() + normalized.slice(1);

    if (!this.extractedPayload.customCriteria) {
      this.extractedPayload.customCriteria = [];
    }
    this.extractedPayload.customCriteria.push(normalized);

    // Also check if it triggers a core filter
    const lower = text.toLowerCase();
    if (lower.includes("dog") || lower.includes("cat") || lower.includes("pet")) {
      this.extractedPayload.petFriendly = true;
    }
    if (lower.includes("car")) {
      this.extractedPayload.parkingNeeded = "Covered Car Parking";
    }
    if (lower.includes("pure veg")) {
      this.extractedPayload.foodPreference = "Pure Veg";
    }

    return {
      addedCriteria: normalized,
      updatedPayload: this.extractedPayload
    };
  }
}
