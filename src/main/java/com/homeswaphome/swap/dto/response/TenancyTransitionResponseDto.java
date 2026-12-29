package com.homeswaphome.swap.dto.response;

import java.time.LocalDateTime;

public class TenancyTransitionResponseDto {

    private Long id;
    private Long matchRecordId;
    private int currentStageNumber;
    private String stageName;
    private String stageDescription;
    private LocalDateTime virtualTourScheduledAt;
    private Boolean virtualTourCompleted;
    private Boolean landlordNocDraftGenerated;
    private Boolean landlordNocSignedByOwnerA;
    private Boolean landlordNocSignedByOwnerB;
    private String agreementStampingRef;
    private Boolean furnitureHandoverAgreed;
    private String keyHandoverDate;
    private Boolean isCompleted;

    public TenancyTransitionResponseDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getMatchRecordId() {
        return matchRecordId;
    }

    public void setMatchRecordId(Long matchRecordId) {
        this.matchRecordId = matchRecordId;
    }

    public int getCurrentStageNumber() {
        return currentStageNumber;
    }

    public void setCurrentStageNumber(int currentStageNumber) {
        this.currentStageNumber = currentStageNumber;
    }

    public String getStageName() {
        return stageName;
    }

    public void setStageName(String stageName) {
        this.stageName = stageName;
    }

    public String getStageDescription() {
        return stageDescription;
    }

    public void setStageDescription(String stageDescription) {
        this.stageDescription = stageDescription;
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
}
