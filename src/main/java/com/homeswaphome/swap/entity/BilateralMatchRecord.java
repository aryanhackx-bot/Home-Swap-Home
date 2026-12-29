package com.homeswaphome.swap.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "bilateral_matches", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_a_id", "user_b_id"})
})
@EntityListeners(AuditingEntityListener.class)
public class BilateralMatchRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_a_id", nullable = false)
    private User userA;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_b_id", nullable = false)
    private User userB;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_a_id")
    private Property propertyA;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_b_id")
    private Property propertyB;

    @Column(name = "bilateral_score")
    private Integer bilateralScore = 90;

    @Column(name = "forward_score")
    private Double forwardScore = 90.0;

    @Column(name = "reverse_score")
    private Double reverseScore = 90.0;

    @Column(name = "location_fit_score")
    private Integer locationFitScore = 32;

    @Column(name = "rent_parity_score")
    private Integer rentParityScore = 24;

    @Column(name = "vibe_rules_score")
    private Integer vibeRulesScore = 19;

    @Column(name = "timing_furniture_score")
    private Integer timingFurnitureScore = 15;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MatchStatus status = MatchStatus.SUGGESTED;

    @Column(name = "matched_at")
    private LocalDateTime matchedAt;

    @Column(name = "why_match_summary", columnDefinition = "TEXT")
    private String whyMatchSummary;

    @OneToOne(mappedBy = "matchRecord", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private TenancyTransition tenancyTransition;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public BilateralMatchRecord() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUserA() {
        return userA;
    }

    public void setUserA(User userA) {
        this.userA = userA;
    }

    public User getUserB() {
        return userB;
    }

    public void setUserB(User userB) {
        this.userB = userB;
    }

    public Property getPropertyA() {
        return propertyA;
    }

    public void setPropertyA(Property propertyA) {
        this.propertyA = propertyA;
    }

    public Property getPropertyB() {
        return propertyB;
    }

    public void setPropertyB(Property propertyB) {
        this.propertyB = propertyB;
    }

    public Integer getBilateralScore() {
        return bilateralScore;
    }

    public void setBilateralScore(Integer bilateralScore) {
        this.bilateralScore = bilateralScore;
    }

    public Double getForwardScore() {
        return forwardScore;
    }

    public void setForwardScore(Double forwardScore) {
        this.forwardScore = forwardScore;
    }

    public Double getReverseScore() {
        return reverseScore;
    }

    public void setReverseScore(Double reverseScore) {
        this.reverseScore = reverseScore;
    }

    public Integer getLocationFitScore() {
        return locationFitScore;
    }

    public void setLocationFitScore(Integer locationFitScore) {
        this.locationFitScore = locationFitScore;
    }

    public Integer getRentParityScore() {
        return rentParityScore;
    }

    public void setRentParityScore(Integer rentParityScore) {
        this.rentParityScore = rentParityScore;
    }

    public Integer getVibeRulesScore() {
        return vibeRulesScore;
    }

    public void setVibeRulesScore(Integer vibeRulesScore) {
        this.vibeRulesScore = vibeRulesScore;
    }

    public Integer getTimingFurnitureScore() {
        return timingFurnitureScore;
    }

    public void setTimingFurnitureScore(Integer timingFurnitureScore) {
        this.timingFurnitureScore = timingFurnitureScore;
    }

    public MatchStatus getStatus() {
        return status;
    }

    public void setStatus(MatchStatus status) {
        this.status = status;
    }

    public LocalDateTime getMatchedAt() {
        return matchedAt;
    }

    public void setMatchedAt(LocalDateTime matchedAt) {
        this.matchedAt = matchedAt;
    }

    public String getWhyMatchSummary() {
        return whyMatchSummary;
    }

    public void setWhyMatchSummary(String whyMatchSummary) {
        this.whyMatchSummary = whyMatchSummary;
    }

    public TenancyTransition getTenancyTransition() {
        return tenancyTransition;
    }

    public void setTenancyTransition(TenancyTransition tenancyTransition) {
        this.tenancyTransition = tenancyTransition;
        if (tenancyTransition != null) {
            tenancyTransition.setMatchRecord(this);
        }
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
