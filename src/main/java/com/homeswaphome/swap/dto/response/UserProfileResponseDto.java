package com.homeswaphome.swap.dto.response;

public class UserProfileResponseDto {

    private Long id;
    private String externalId;
    private String name;
    private String email;
    private String phone;
    private String avatar;
    private String roleTitle;
    private String company;
    private String role;
    private Boolean isVerified;
    private String irisStatus;
    private Boolean tenancyDocVerified;
    private Boolean landlordConsentReceived;
    private Double rating;
    private Integer swapsCompleted;
    private String relocationReason;

    private PropertyResponseDto userHas;
    private SwapPreferencesResponseDto userWants;

    public UserProfileResponseDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getExternalId() {
        return externalId;
    }

    public void setExternalId(String externalId) {
        this.externalId = externalId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAvatar() {
        return avatar;
    }

    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    public String getRoleTitle() {
        return roleTitle;
    }

    public void setRoleTitle(String roleTitle) {
        this.roleTitle = roleTitle;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Boolean getIsVerified() {
        return isVerified;
    }

    public void setIsVerified(Boolean isVerified) {
        this.isVerified = isVerified;
    }

    public String getIrisStatus() {
        return irisStatus;
    }

    public void setIrisStatus(String irisStatus) {
        this.irisStatus = irisStatus;
    }

    public Boolean getTenancyDocVerified() {
        return tenancyDocVerified;
    }

    public void setTenancyDocVerified(Boolean tenancyDocVerified) {
        this.tenancyDocVerified = tenancyDocVerified;
    }

    public Boolean getLandlordConsentReceived() {
        return landlordConsentReceived;
    }

    public void setLandlordConsentReceived(Boolean landlordConsentReceived) {
        this.landlordConsentReceived = landlordConsentReceived;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Integer getSwapsCompleted() {
        return swapsCompleted;
    }

    public void setSwapsCompleted(Integer swapsCompleted) {
        this.swapsCompleted = swapsCompleted;
    }

    public String getRelocationReason() {
        return relocationReason;
    }

    public void setRelocationReason(String relocationReason) {
        this.relocationReason = relocationReason;
    }

    public PropertyResponseDto getUserHas() {
        return userHas;
    }

    public void setUserHas(PropertyResponseDto userHas) {
        this.userHas = userHas;
    }

    public SwapPreferencesResponseDto getUserWants() {
        return userWants;
    }

    public void setUserWants(SwapPreferencesResponseDto userWants) {
        this.userWants = userWants;
    }
}
