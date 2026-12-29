package com.homeswaphome.swap.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "swap_preferences")
@EntityListeners(AuditingEntityListener.class)
public class SwapPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "target_city", nullable = false)
    private String targetCity;

    @ElementCollection
    @CollectionTable(name = "pref_localities", joinColumns = @JoinColumn(name = "preference_id"))
    @Column(name = "locality_name")
    private List<String> preferredLocalities = new ArrayList<>();

    private String bhk = "2 BHK";

    @Column(name = "min_rent")
    private Double minRent = 30000.0;

    @Column(name = "max_rent", nullable = false)
    private Double maxRent = 40000.0;

    @Column(name = "rent_parity_tolerance")
    private Double rentParityTolerance = 3500.0;

    private String furnishing = "Fully Furnished";

    @Column(name = "move_in_date")
    private String moveInDate = "2026-11-01";

    @Column(name = "pet_friendly")
    private Boolean petFriendly = true;

    @Column(name = "food_preference")
    private String foodPreference = "Non-Veg Friendly";

    @Column(name = "alcohol_policy")
    private String alcoholPolicy = "Allowed";

    @Column(name = "noise_level")
    private String noiseLevel = "Peaceful / WFH Friendly";

    @Column(name = "parking_needed")
    private String parkingNeeded = "Covered Car Parking";

    @Column(name = "willing_to_swap_furniture")
    private Boolean willingToSwapFurniture = true;

    @ElementCollection
    @CollectionTable(name = "pref_custom_criteria", joinColumns = @JoinColumn(name = "preference_id"))
    @Column(name = "criteria_text", columnDefinition = "TEXT")
    private List<String> customCriteria = new ArrayList<>();

    @Column(name = "llm_summary_prompt", columnDefinition = "TEXT")
    private String llmSummaryPrompt;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public SwapPreferences() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
