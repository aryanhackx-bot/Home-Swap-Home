package com.homeswaphome.swap.dto.response;

import java.util.ArrayList;
import java.util.List;

public class WhyMatchDto {

    private String headline;
    private String detailedSummary;
    private List<String> positiveHighlights = new ArrayList<>();
    private List<String> frictionPoints = new ArrayList<>();
    private String landlordNocStatus;
    private String zeroVacancySummary;

    public WhyMatchDto() {
    }

    public String getHeadline() {
        return headline;
    }

    public void setHeadline(String headline) {
        this.headline = headline;
    }

    public String getDetailedSummary() {
        return detailedSummary;
    }

    public void setDetailedSummary(String detailedSummary) {
        this.detailedSummary = detailedSummary;
    }

    public List<String> getPositiveHighlights() {
        return positiveHighlights;
    }

    public void setPositiveHighlights(List<String> positiveHighlights) {
        this.positiveHighlights = positiveHighlights;
    }

    public List<String> getFrictionPoints() {
        return frictionPoints;
    }

    public void setFrictionPoints(List<String> frictionPoints) {
        this.frictionPoints = frictionPoints;
    }

    public String getLandlordNocStatus() {
        return landlordNocStatus;
    }

    public void setLandlordNocStatus(String landlordNocStatus) {
        this.landlordNocStatus = landlordNocStatus;
    }

    public String getZeroVacancySummary() {
        return zeroVacancySummary;
    }

    public void setZeroVacancySummary(String zeroVacancySummary) {
        this.zeroVacancySummary = zeroVacancySummary;
    }
}
