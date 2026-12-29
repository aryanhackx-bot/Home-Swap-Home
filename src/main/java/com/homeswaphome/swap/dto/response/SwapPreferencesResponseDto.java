package com.homeswaphome.swap.dto.response;

import java.util.List;

public class SwapPreferencesResponseDto {

    private Long id;
    private Long userId;
    private String targetCity;
    private List<String> preferredLocalities;
    private String bhk;
    private Double minRent;
    private Double maxRent;
    private Double rentParityTolerance;
    private String furnishing;
    private String moveInDate;
    private Boolean petFriendly;
    private String foodPreference;
    private String alcoholPolicy;
    private String noiseLevel;
    private String parkingNeeded;
    private Boolean willingToSwapFurniture;
    private List<String> customCriteria;
    private String llmSummaryPrompt;

    public SwapPreferencesResponseDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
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
