package com.homeswaphome.swap.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.ArrayList;
import java.util.List;

public class SwapPreferencesRequestDto {

    @NotBlank(message = "Target city is required")
    private String targetCity;

    private List<String> preferredLocalities = new ArrayList<>();

    @NotBlank(message = "BHK requirement is required")
    private String bhk;

    private Double minRent;

    @NotNull(message = "Max rent is required")
    @Positive(message = "Max rent must be positive")
    private Double maxRent;

    private Double rentParityTolerance = 3500.0;
    private String furnishing = "Fully Furnished";
    private String moveInDate = "2026-11-01";
    private Boolean petFriendly = true;
    private String foodPreference = "Non-Veg Friendly";
    private String alcoholPolicy = "Allowed";
    private String noiseLevel = "Peaceful / WFH Friendly";
    private String parkingNeeded = "Covered Car Parking";
    private Boolean willingToSwapFurniture = true;
    private List<String> customCriteria = new ArrayList<>();
    private String llmSummaryPrompt;

    public SwapPreferencesRequestDto() {
    }

    public String getTargetCity() {
        return targetCity;
    }

    public void setTargetCity(String targetCity) {
        this.targetCity = targetCity;
    }

    public List<String> getPreferredLocalities() {
        return preferredLocalities;
    }

    public void setPreferredLocalities(List<String> preferredLocalities) {
        this.preferredLocalities = preferredLocalities;
    }

    public String getBhk() {
        return bhk;
    }

    public void setBhk(String bhk) {
        this.bhk = bhk;
    }

    public Double getMinRent() {
        return minRent;
    }

    public void setMinRent(Double minRent) {
        this.minRent = minRent;
    }

    public Double getMaxRent() {
        return maxRent;
    }

    public void setMaxRent(Double maxRent) {
        this.maxRent = maxRent;
    }

    public Double getRentParityTolerance() {
        return rentParityTolerance;
    }

    public void setRentParityTolerance(Double rentParityTolerance) {
        this.rentParityTolerance = rentParityTolerance;
    }

    public String getFurnishing() {
        return furnishing;
    }

    public void setFurnishing(String furnishing) {
        this.furnishing = furnishing;
    }

    public String getMoveInDate() {
        return moveInDate;
    }

    public void setMoveInDate(String moveInDate) {
        this.moveInDate = moveInDate;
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

    public String getParkingNeeded() {
        return parkingNeeded;
    }

    public void setParkingNeeded(String parkingNeeded) {
        this.parkingNeeded = parkingNeeded;
    }

    public Boolean getWillingToSwapFurniture() {
        return willingToSwapFurniture;
    }

    public void setWillingToSwapFurniture(Boolean willingToSwapFurniture) {
        this.willingToSwapFurniture = willingToSwapFurniture;
    }

    public List<String> getCustomCriteria() {
        return customCriteria;
    }

    public void setCustomCriteria(List<String> customCriteria) {
        this.customCriteria = customCriteria;
    }

    public String getLlmSummaryPrompt() {
        return llmSummaryPrompt;
    }

    public void setLlmSummaryPrompt(String llmSummaryPrompt) {
        this.llmSummaryPrompt = llmSummaryPrompt;
    }
}
