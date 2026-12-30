// Natural Language Query Engine for Home-Swap-Home

export const CITIES = [
  { name: 'Pune', re: /\bpune\b/ },
  { name: 'Mumbai', re: /\b(mumbai|bombay)\b/ },
  { name: 'Hyderabad', re: /\bhyderabad\b/ },
  { name: 'Delhi NCR', re: /\b(delhi|gurgaon|gurugram|noida|ncr)\b/ },
  { name: 'Bangalore', re: /\b(bangalore|bengaluru|blr)\b/ }
];

export const LOCALITIES = [
  { name: 'Koregaon Park', city: 'Pune', re: /\b(koregaon|kp)\b/ },
  { name: 'Kalyani Nagar', city: 'Pune', re: /\bkalyani\b/ },
  { name: 'Viman Nagar', city: 'Pune', re: /\bviman\b/ },
  { name: 'Baner', city: 'Pune', re: /\bbaner\b/ },
  { name: 'Wakad', city: 'Pune', re: /\b(wakad|hinjewadi)\b/ },
  { name: 'Koramangala', city: 'Bangalore', re: /\bkoramangala\b/ },
  { name: 'Indiranagar', city: 'Bangalore', re: /\bindira\s?nagar\b/ },
  { name: 'HSR Layout', city: 'Bangalore', re: /\bhsr\b/ },
  { name: 'Bellandur', city: 'Bangalore', re: /\bbellandur\b/ },
  { name: 'Whitefield', city: 'Bangalore', re: /\bwhitefield\b/ },
  { name: 'Bandra', city: 'Mumbai', re: /\bbandra\b/ },
  { name: 'Andheri', city: 'Mumbai', re: /\bandheri\b/ },
  { name: 'Powai', city: 'Mumbai', re: /\bpowai\b/ },
  { name: 'Hitec City', city: 'Hyderabad', re: /\b(hitec|hitech)\s?city\b/ },
  { name: 'Gachibowli', city: 'Hyderabad', re: /\bgachibowli\b/ },
  { name: 'Gurgaon', city: 'Delhi NCR', re: /\b(gurgaon|gurugram)\b/ }
];

/**
 * Rule-based entity extraction from free text into the userWants shape.
 * Returns only the fields the text actually mentions.
 */
export function extractHousingPreferences(text) {
  const lower = String(text || '').toLowerCase();
  const out = {};

  // Localities first: a known locality also fixes the city
  const localities = LOCALITIES.filter(l => l.re.test(lower));
  if (localities.length > 0) out.preferredLocalities = localities.map(l => l.name);

  // City: prefer the one after "to" / "in" / "at" ("moving from Bangalore to Pune" => Pune)
  const mentioned = CITIES.map(c => ({ ...c, idx: lower.search(c.re) })).filter(c => c.idx >= 0);
  const targeted = mentioned.find(c => new RegExp(`\\b(to|in|at|into)\\s+(the\\s+)?${c.re.source.replace(/\\b/g, '')}`).test(lower));
  const city = targeted || (localities[0] && CITIES.find(c => c.name === localities[0].city)) || mentioned.sort((a, b) => a.idx - b.idx)[0];
  if (city) out.targetCity = city.name;

  const bhk = lower.match(/([1-4])\s*(bhk|bed|bedroom|rk)/);
  if (bhk) out.bhk = `${bhk[1]} BHK`;

  // Budget: "40k", "40 k", "₹40,000", "40000", "1.2 lakh"
  const lakh = lower.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|l)\b/);
  const k = lower.match(/(\d{2,3})\s*k\b/);
  const num = lower.match(/₹?\s*(\d{1,3}(?:,\d{3})+|\d{5,6})/);
  if (lakh) out.maxRent = Math.round(parseFloat(lakh[1]) * 100000);
  else if (k) out.maxRent = parseInt(k[1], 10) * 1000;
  else if (num) out.maxRent = parseInt(num[1].replace(/,/g, ''), 10);

  if (/\b(pets?|dogs?|cats?|puppy)\b/.test(lower)) {
    out.petFriendly = !/\bno\s+pets?\b|\bnot\s+pet/.test(lower);
  }

  if (/pure veg|only veg|\bjain\b|vegetarian only/.test(lower)) out.foodPreference = 'Pure Veg';
  else if (/non[\s-]?veg|any food/.test(lower)) out.foodPreference = 'Non-Veg OK';

  if (/\bcar\b|parking|\bev\b/.test(lower)) out.parkingNeeded = true;

  if (/fully furnished/.test(lower)) out.furnishing = 'Fully Furnished';
  else if (/semi[\s-]?furnished/.test(lower)) out.furnishing = 'Semi Furnished';
  else if (/unfurnished/.test(lower)) out.furnishing = 'Unfurnished';

  if (/furniture|sofa|swap .*bed|dining table/.test(lower)) out.willingToSwapFurniture = !/no furniture|without furniture/.test(lower);

  if (/\bquiet\b|\bwfh\b|work from home|peaceful/.test(lower)) out.noiseLevel = 'Quiet / WFH';

  return out;
}

export class NaturalLanguageProcessor {
  constructor(database) {
    this.db = database;
    this.conversationHistory = [];
    this.extractedPayload = (database && database.currentUser && database.currentUser.userWants) 
      ? { ...database.currentUser.userWants } 
      : {};
  }

  /**
   * Process a message from the user during onboarding
   * Returns: { reply: string, isComplete: boolean, structuredPayload: object, followUpQuestion?: string }
   */
  processOnboardingMessage(userMessage) {
    const text = userMessage.trim();
    this.conversationHistory.push({ sender: "user", text });

    const lower = text.toLowerCase();

    // 1. Entity Extraction (shared with the backend fallback in server/server.js)
    Object.assign(this.extractedPayload, extractHousingPreferences(text));
    if (!this.extractedPayload.customCriteria) this.extractedPayload.customCriteria = [];

    // Custom extracted criteria
    if (lower.includes("balcony") && !this.extractedPayload.customCriteria.includes("Spacious balcony with sunlight")) {
      this.extractedPayload.customCriteria.push("Spacious balcony with sunlight");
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
