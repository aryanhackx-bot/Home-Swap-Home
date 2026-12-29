package com.homeswaphome.swap.dto.response;

public class ScoreBreakdownDto {

    private int locationFit;
    private int rentParity;
    private int vibeRules;
    private int furnitureTiming;

    public ScoreBreakdownDto() {
    }

    public ScoreBreakdownDto(int locationFit, int rentParity, int vibeRules, int furnitureTiming) {
        this.locationFit = locationFit;
        this.rentParity = rentParity;
        this.vibeRules = vibeRules;
        this.furnitureTiming = furnitureTiming;
    }

    public int getLocationFit() {
        return locationFit;
    }

    public void setLocationFit(int locationFit) {
        this.locationFit = locationFit;
    }

    public int getRentParity() {
        return rentParity;
    }

    public void setRentParity(int rentParity) {
        this.rentParity = rentParity;
    }

    public int getVibeRules() {
        return vibeRules;
    }

    public void setVibeRules(int vibeRules) {
        this.vibeRules = vibeRules;
    }

    public int getFurnitureTiming() {
        return furnitureTiming;
    }

    public void setFurnitureTiming(int furnitureTiming) {
        this.furnitureTiming = furnitureTiming;
    }
}
