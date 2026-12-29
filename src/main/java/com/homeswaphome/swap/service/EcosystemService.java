package com.homeswaphome.swap.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class EcosystemService {

    public Map<String, Object> validateMoversCoupon(String couponCode) {
        Map<String, Object> response = new HashMap<>();
        if ("HOMESWAP25".equalsIgnoreCase(couponCode)) {
            response.put("valid", true);
            response.put("discountPercentage", 25);
            response.put("estimatedSavings", "₹24,000");
            response.put("description", "Active for verified Home-Swap-Home movers & packers. Applies to personal luggage and box transit.");
        } else {
            response.put("valid", false);
            response.put("message", "Invalid coupon code. Use HOMESWAP25 for 25% discount.");
        }
        return response;
    }

    public Map<String, Object> getPrimePassDetails() {
        Map<String, Object> response = new HashMap<>();
        response.put("tier", "Home-Swap-Home Prime Pass");
        response.put("price", 1999);
        response.put("currency", "INR");
        response.put("benefits", new String[]{
                "Unlimited Inter-City Bilateral Swipes",
                "10x AI Bilateral Priority in Candidate Deck",
                "Dedicated Legal Executive for Landlord Tri-Party NOC",
                "Free Karnataka & Maharashtra State E-Stamp Duty Agreement",
                "Zero Deposit Escrow Protection Guarantee"
        });
        return response;
    }
}
