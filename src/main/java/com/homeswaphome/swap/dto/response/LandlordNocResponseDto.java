package com.homeswaphome.swap.dto.response;

public class LandlordNocResponseDto {

    private String agreementId;
    private String title;
    private String status;
    private String outgoingTenantName;
    private String incomingTenantName;
    private String propertyAddress;
    private Double monthlyRent;
    private Double transferableDeposit;
    private String moveInDate;
    private String digitalStampRef;
    private String landlordConsentStatus;
    private String downloadDraftUrl;

    public LandlordNocResponseDto() {
    }

    public String getAgreementId() {
        return agreementId;
    }

    public void setAgreementId(String agreementId) {
        this.agreementId = agreementId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getOutgoingTenantName() {
        return outgoingTenantName;
    }

    public void setOutgoingTenantName(String outgoingTenantName) {
        this.outgoingTenantName = outgoingTenantName;
    }

    public String getIncomingTenantName() {
        return incomingTenantName;
    }

    public void setIncomingTenantName(String incomingTenantName) {
        this.incomingTenantName = incomingTenantName;
    }

    public String getPropertyAddress() {
        return propertyAddress;
    }

    public void setPropertyAddress(String propertyAddress) {
        this.propertyAddress = propertyAddress;
    }

    public Double getMonthlyRent() {
        return monthlyRent;
    }

    public void setMonthlyRent(Double monthlyRent) {
        this.monthlyRent = monthlyRent;
    }

    public Double getTransferableDeposit() {
        return transferableDeposit;
    }

    public void setTransferableDeposit(Double transferableDeposit) {
        this.transferableDeposit = transferableDeposit;
    }

    public String getMoveInDate() {
        return moveInDate;
    }

    public void setMoveInDate(String moveInDate) {
        this.moveInDate = moveInDate;
    }

    public String getDigitalStampRef() {
        return digitalStampRef;
    }

    public void setDigitalStampRef(String digitalStampRef) {
        this.digitalStampRef = digitalStampRef;
    }

    public String getLandlordConsentStatus() {
        return landlordConsentStatus;
    }

    public void setLandlordConsentStatus(String landlordConsentStatus) {
        this.landlordConsentStatus = landlordConsentStatus;
    }

    public String getDownloadDraftUrl() {
        return downloadDraftUrl;
    }

    public void setDownloadDraftUrl(String downloadDraftUrl) {
        this.downloadDraftUrl = downloadDraftUrl;
    }
}
