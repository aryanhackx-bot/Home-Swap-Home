// NLP Requirements Normalization Engine
// Converts free-form natural language into standardized canonical key-value pairs

export class NlpStandardizer {
  /**
   * Parse arbitrary text and map to standardized requirement categories and canonical values
   */
  static standardize(text) {
    if (!text || typeof text !== 'string') return [];

    const lower = text.toLowerCase().trim();
    const results = [];

    // 0a. Target City
    const cities = ['Pune', 'Bangalore', 'Mumbai', 'Hyderabad', 'Delhi', 'Gurgaon', 'Noida'];
    for (const city of cities) {
      if (lower.includes(city.toLowerCase())) {
        results.push({
          category: 'Target City',
          value: city,
          canonical: `Target City: ${city}`
        });
        break;
      }
    }

    // 0b. BHK Configuration
    const bhkMatch = lower.match(/([1-4])\s*bhk/);
    if (bhkMatch) {
      const bhkVal = `${bhkMatch[1]} BHK`;
      results.push({
        category: 'Configuration',
        value: bhkVal,
        canonical: `BHK: ${bhkVal}`
      });
    }

    // 1. Parking
    if (lower.includes('ev charger') || lower.includes('electric vehicle') || lower.includes('ev charging') || lower.includes('charging point')) {
      results.push({
        category: 'Parking',
        value: 'EV Charger Ready',
        canonical: 'Parking: EV Charger Ready'
      });
    } else if (lower.includes('car and bike') || (lower.includes('car') && lower.includes('bike'))) {
      results.push({
        category: 'Parking',
        value: 'Covered Car + Bike Parking',
        canonical: 'Parking: Covered Car + Bike Parking'
      });
    } else if (lower.includes('car') || lower.includes('covered parking')) {
      results.push({
        category: 'Parking',
        value: 'Covered Car Parking',
        canonical: 'Parking: Covered Car Parking'
      });
    } else if (lower.includes('bike') || lower.includes('two wheeler')) {
      results.push({
        category: 'Parking',
        value: 'Dedicated Bike Parking',
        canonical: 'Parking: Dedicated Bike Parking'
      });
    }

    // 2. Balcony & Views
    if (lower.includes('balcony') || lower.includes('terrace') || lower.includes('deck')) {
      if (lower.includes('sun') || lower.includes('plant') || lower.includes('morning')) {
        results.push({
          category: 'Balcony',
          value: 'Sunlit / Plant Friendly',
          canonical: 'Balcony: Sunlit / Plant Friendly'
        });
      } else if (lower.includes('sunset') || lower.includes('view') || lower.includes('tree')) {
        results.push({
          category: 'Balcony',
          value: 'Scenic Tree/Sunset View',
          canonical: 'Balcony: Scenic Tree/Sunset View'
        });
      } else {
        results.push({
          category: 'Balcony',
          value: 'Open Air Balcony',
          canonical: 'Balcony: Open Air Balcony'
        });
      }
    }

    // 3. WFH & Connectivity
    if (lower.includes('wfh') || lower.includes('quiet') || lower.includes('silent') || lower.includes('remote') || lower.includes('call')) {
      results.push({
        category: 'WFH Environment',
        value: 'Silent / Night Calls OK',
        canonical: 'WFH Environment: Silent / Night Calls OK'
      });
    }
    if (lower.includes('power backup') || lower.includes('generator') || lower.includes('dg backup') || lower.includes('electricity backup')) {
      results.push({
        category: 'Power Reliability',
        value: '100% DG Power Backup',
        canonical: 'Power Reliability: 100% DG Power Backup'
      });
    }
    if (lower.includes('fiber') || lower.includes('wifi') || lower.includes('internet') || lower.includes('broadband')) {
      results.push({
        category: 'Connectivity',
        value: 'High-Speed Fiber Ready',
        canonical: 'Connectivity: High-Speed Fiber Ready'
      });
    }

    // 4. Pet Policy
    if (lower.includes('pet') || lower.includes('dog') || lower.includes('cat') || lower.includes('puppy')) {
      if (lower.includes('no pet') || lower.includes('not pet')) {
        results.push({
          category: 'Pet Policy',
          value: 'No Pets Required',
          canonical: 'Pet Policy: No Pets Required'
        });
      } else {
        results.push({
          category: 'Pet Policy',
          value: 'Dogs & Cats Allowed',
          canonical: 'Pet Policy: Dogs & Cats Allowed'
        });
      }
    }

    // 5. Food Habits
    if (lower.includes('pure veg') || lower.includes('only veg') || lower.includes('vegetarian') || lower.includes('jain')) {
      results.push({
        category: 'Food Preference',
        value: 'Pure Veg Friendly',
        canonical: 'Food Preference: Pure Veg Friendly'
      });
    } else if (lower.includes('non-veg') || lower.includes('non veg') || lower.includes('any food')) {
      results.push({
        category: 'Food Preference',
        value: 'Non-Veg Friendly (No Restrictions)',
        canonical: 'Food Preference: Non-Veg Friendly (No Restrictions)'
      });
    }

    // 6. Landlord Stance
    if (lower.includes('landlord') || lower.includes('owner') || lower.includes('intrusion') || lower.includes('chill') || lower.includes('visit')) {
      results.push({
        category: 'Landlord Stance',
        value: 'Visit-Free / Non-Intrusive Owner',
        canonical: 'Landlord Stance: Visit-Free / Non-Intrusive Owner'
      });
    }

    // 7. Furniture Exchange
    if (lower.includes('furniture') || lower.includes('sofa') || lower.includes('dining') || lower.includes('washing machine') || lower.includes('fridge') || lower.includes('bed')) {
      results.push({
        category: 'Furniture Exchange',
        value: 'Living & Appliance Items Ready',
        canonical: 'Furniture Exchange: Living & Appliance Items Ready'
      });
    }

    // 8. Society Amenities
    if (lower.includes('gym') || lower.includes('fitness')) {
      results.push({
        category: 'Amenities',
        value: 'Clubhouse & Gymnasium',
        canonical: 'Amenities: Clubhouse & Gymnasium'
      });
    }
    if (lower.includes('pool') || lower.includes('swimming')) {
      results.push({
        category: 'Amenities',
        value: 'Swimming Pool',
        canonical: 'Amenities: Swimming Pool'
      });
    }

    // Fallback if no specific rule matched: Title case the raw input
    if (results.length === 0) {
      const cleaned = text.charAt(0).toUpperCase() + text.slice(1);
      results.push({
        category: 'Custom Preference',
        value: cleaned,
        canonical: `Custom: ${cleaned}`
      });
    }

    return results;
  }
}
