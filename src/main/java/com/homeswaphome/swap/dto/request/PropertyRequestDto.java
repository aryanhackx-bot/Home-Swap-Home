package com.homeswaphome.swap.dto.request;

import com.homeswaphome.swap.entity.PropertyVibe;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.ArrayList;
import java.util.List;

public class PropertyRequestDto {

    @NotBlank(message = "Property title is required")
    private String title;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "Locality is required")
    private String locality;

    private String subLocality;
    private String address;

    @NotNull(message = "Rent is required")
    @Positive(message = "Rent must be positive")
    private Double rent;

    @NotNull(message = "Deposit is required")
    @Positive(message = "Deposit must be positive")
    private Double deposit;

    @NotBlank(message = "BHK configuration is required")
    private String bhk;

    private Integer sqft;
    private String floor;
    private String furnishing;
    private String availableFrom;
    private String societyName;

    private List<String> photos = new ArrayList<>();
    private PropertyVibe vibe = new PropertyVibe();
    private List<String> furnitureToSwap = new ArrayList<>();
    private List<String> amenities = new ArrayList<>();

    public PropertyRequestDto() {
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
}
