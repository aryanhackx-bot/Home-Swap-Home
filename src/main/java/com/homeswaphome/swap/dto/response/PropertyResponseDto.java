package com.homeswaphome.swap.dto.response;

import com.homeswaphome.swap.entity.PropertyVibe;

import java.time.LocalDateTime;
import java.util.List;

public class PropertyResponseDto {

    private Long id;
    private String propertyCode;
    private Long userId;
    private String title;
    private String city;
    private String locality;
    private String subLocality;
    private String address;
    private Double rent;
    private Double deposit;
    private String bhk;
    private Integer sqft;
    private String floor;
    private String furnishing;
    private String availableFrom;
    private String societyName;
    private List<String> photos;
    private PropertyVibe vibe;
    private List<String> furnitureToSwap;
    private List<String> amenities;
    private Boolean isBoosted;
    private LocalDateTime boostExpiresAt;

    public PropertyResponseDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPropertyCode() {
        return propertyCode;
    }

    public void setPropertyCode(String propertyCode) {
        this.propertyCode = propertyCode;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getLocality() {
        return locality;
    }

    public void setLocality(String locality) {
        this.locality = locality;
    }

    public String getSubLocality() {
        return subLocality;
    }

    public void setSubLocality(String subLocality) {
        this.subLocality = subLocality;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Double getRent() {
        return rent;
    }

    public void setRent(Double rent) {
        this.rent = rent;
    }

    public Double getDeposit() {
        return deposit;
    }

    public void setDeposit(Double deposit) {
        this.deposit = deposit;
    }

    public String getBhk() {
        return bhk;
    }

    public void setBhk(String bhk) {
        this.bhk = bhk;
    }

    public Integer getSqft() {
        return sqft;
    }

    public void setSqft(Integer sqft) {
        this.sqft = sqft;
    }

    public String getFloor() {
        return floor;
    }

    public void setFloor(String floor) {
        this.floor = floor;
    }

    public String getFurnishing() {
        return furnishing;
    }

    public void setFurnishing(String furnishing) {
        this.furnishing = furnishing;
    }

    public String getAvailableFrom() {
        return availableFrom;
    }

    public void setAvailableFrom(String availableFrom) {
        this.availableFrom = availableFrom;
    }

    public String getSocietyName() {
        return societyName;
    }

    public void setSocietyName(String societyName) {
        this.societyName = societyName;
    }

    public List<String> getPhotos() {
        return photos;
    }

    public void setPhotos(List<String> photos) {
        this.photos = photos;
    }

    public PropertyVibe getVibe() {
        return vibe;
    }

    public void setVibe(PropertyVibe vibe) {
        this.vibe = vibe;
    }

    public List<String> getFurnitureToSwap() {
        return furnitureToSwap;
    }

    public void setFurnitureToSwap(List<String> furnitureToSwap) {
        this.furnitureToSwap = furnitureToSwap;
    }

    public List<String> getAmenities() {
        return amenities;
    }

    public void setAmenities(List<String> amenities) {
        this.amenities = amenities;
    }

    public Boolean getIsBoosted() {
        return isBoosted;
    }

    public void setIsBoosted(Boolean isBoosted) {
        this.isBoosted = isBoosted;
    }

    public LocalDateTime getBoostExpiresAt() {
        return boostExpiresAt;
    }

    public void setBoostExpiresAt(LocalDateTime boostExpiresAt) {
        this.boostExpiresAt = boostExpiresAt;
    }
}
