package com.homeswaphome.swap.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "tenancy_transitions")
@EntityListeners(AuditingEntityListener.class)
public class TenancyTransition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "match_record_id", nullable = false)
    private BilateralMatchRecord matchRecord;

    @Enumerated(EnumType.STRING)
    @Column(name = "current_stage", nullable = false)
    private TransitionStage currentStage = TransitionStage.STAGE_2_VIRTUAL_TOUR;

    @Column(name = "virtual_tour_scheduled_at")
    private LocalDateTime virtualTourScheduledAt;

    @Column(name = "virtual_tour_completed")
    private Boolean virtualTourCompleted = true;

    @Column(name = "landlord_noc_draft_generated")
    private Boolean landlordNocDraftGenerated = true;

    @Column(name = "landlord_noc_signed_by_owner_a")
    private Boolean landlordNocSignedByOwnerA = true;

    @Column(name = "landlord_noc_signed_by_owner_b")
    private Boolean landlordNocSignedByOwnerB = false;

    @Column(name = "agreement_stamping_ref")
    private String agreementStampingRef = "HSH-NOC-BLR-PNE-2026-9921";

    @Column(name = "furniture_handover_agreed")
    private Boolean furnitureHandoverAgreed = true;

    @Column(name = "key_handover_date")
    private String keyHandoverDate = "2026-11-01";

    @Column(name = "is_completed")
    private Boolean isCompleted = false;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public TenancyTransition() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public BilateralMatchRecord getMatchRecord() {
        return matchRecord;
    }

    public void setMatchRecord(BilateralMatchRecord matchRecord) {
        this.matchRecord = matchRecord;
    }

    public TransitionStage getCurrentStage() {
        return currentStage;
    }

    public void setCurrentStage(TransitionStage currentStage) {
        this.currentStage = currentStage;
    }

    public LocalDateTime getVirtualTourScheduledAt() {
        return virtualTourScheduledAt;
    }

    public void setVirtualTourScheduledAt(LocalDateTime virtualTourScheduledAt) {
        this.virtualTourScheduledAt = virtualTourScheduledAt;
    }

    public Boolean getVirtualTourCompleted() {
        return virtualTourCompleted;
    }

    public void setVirtualTourCompleted(Boolean virtualTourCompleted) {
        this.virtualTourCompleted = virtualTourCompleted;
    }

    public Boolean getLandlordNocDraftGenerated() {
        return landlordNocDraftGenerated;
    }

    public void setLandlordNocDraftGenerated(Boolean landlordNocDraftGenerated) {
        this.landlordNocDraftGenerated = landlordNocDraftGenerated;
    }

    public Boolean getLandlordNocSignedByOwnerA() {
        return landlordNocSignedByOwnerA;
    }

    public void setLandlordNocSignedByOwnerA(Boolean landlordNocSignedByOwnerA) {
        this.landlordNocSignedByOwnerA = landlordNocSignedByOwnerA;
    }

    public Boolean getLandlordNocSignedByOwnerB() {
        return landlordNocSignedByOwnerB;
    }

    public void setLandlordNocSignedByOwnerB(Boolean landlordNocSignedByOwnerB) {
        this.landlordNocSignedByOwnerB = landlordNocSignedByOwnerB;
    }

    public String getAgreementStampingRef() {
        return agreementStampingRef;
    }

    public void setAgreementStampingRef(String agreementStampingRef) {
        this.agreementStampingRef = agreementStampingRef;
    }

    public Boolean getFurnitureHandoverAgreed() {
        return furnitureHandoverAgreed;
    }

    public void setFurnitureHandoverAgreed(Boolean furnitureHandoverAgreed) {
        this.furnitureHandoverAgreed = furnitureHandoverAgreed;
    }

    public String getKeyHandoverDate() {
        return keyHandoverDate;
    }

    public void setKeyHandoverDate(String keyHandoverDate) {
        this.keyHandoverDate = keyHandoverDate;
    }

    public Boolean getIsCompleted() {
        return isCompleted;
    }

    public void setIsCompleted(Boolean isCompleted) {
        this.isCompleted = isCompleted;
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
