package com.homeswaphome.swap.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@EntityListeners(AuditingEntityListener.class)
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "external_id", unique = true)
    private String externalId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String phone;

    @Column(nullable = false)
    private String password;

    private String avatar;

    @Column(name = "role_title")
    private String roleTitle;

    private String company;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role = Role.ROLE_TENANT;

    @Column(name = "is_verified")
    private Boolean isVerified = true;

    @Column(name = "iris_status")
    private String irisStatus = "VERIFIED";

    @Column(name = "tenancy_doc_verified")
    private Boolean tenancyDocVerified = true;

    @Column(name = "landlord_consent_received")
    private Boolean landlordConsentReceived = true;

    private Double rating = 4.9;

    @Column(name = "swaps_completed")
    private Integer swapsCompleted = 0;

    @Column(name = "relocation_reason", columnDefinition = "TEXT")
    private String relocationReason;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Property property; // What the user has

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private SwapPreferences swapPreferences; // What the user wants

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public User() {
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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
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

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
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

    public Property getProperty() {
        return property;
    }

    public void setProperty(Property property) {
        this.property = property;
        if (property != null) {
            property.setUser(this);
        }
    }

    public SwapPreferences getSwapPreferences() {
        return swapPreferences;
    }

    public void setSwapPreferences(SwapPreferences swapPreferences) {
        this.swapPreferences = swapPreferences;
        if (swapPreferences != null) {
            swapPreferences.setUser(this);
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
