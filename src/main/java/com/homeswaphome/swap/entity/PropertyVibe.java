package com.homeswaphome.swap.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class PropertyVibe {

    private Boolean petFriendly = true;
    private String foodPreference = "All Welcome";
    private String alcoholPolicy = "Allowed";
    private String noiseLevel = "Peaceful / WFH Friendly";
    private String landlordVibe = "Zero intrusion, cooperative owner";
    private String parking = "Covered Car Parking";

    public PropertyVibe() {
    }

    public PropertyVibe(Boolean petFriendly, String foodPreference, String alcoholPolicy, 
                        String noiseLevel, String landlordVibe, String parking) {
        this.petFriendly = petFriendly;
        this.foodPreference = foodPreference;
        this.alcoholPolicy = alcoholPolicy;
        this.noiseLevel = noiseLevel;
        this.landlordVibe = landlordVibe;
        this.parking = parking;
    }

    public Boolean getPetFriendly() {
        return petFriendly;
    }

    public void setPetFriendly(Boolean petFriendly) {
        this.petFriendly = petFriendly;
    }

    public String getFoodPreference() {
        return foodPreference;
    }

    public void setFoodPreference(String foodPreference) {
        this.foodPreference = foodPreference;
    }

    public String getAlcoholPolicy() {
        return alcoholPolicy;
    }

    public void setAlcoholPolicy(String alcoholPolicy) {
        this.alcoholPolicy = alcoholPolicy;
    }

    public String getNoiseLevel() {
        return noiseLevel;
    }

    public void setNoiseLevel(String noiseLevel) {
        this.noiseLevel = noiseLevel;
    }

    public String getLandlordVibe() {
        return landlordVibe;
    }

    public void setLandlordVibe(String landlordVibe) {
        this.landlordVibe = landlordVibe;
    }

    public String getParking() {
        return parking;
    }

    public void setParking(String parking) {
        this.parking = parking;
    }
}
