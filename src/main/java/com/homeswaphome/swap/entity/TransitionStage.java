package com.homeswaphome.swap.entity;

public enum TransitionStage {
    STAGE_1_MUTUAL_MATCH(1, "Mutual Swap Match Verified"),
    STAGE_2_VIRTUAL_TOUR(2, "Virtual Video Tour"),
    STAGE_3_LANDLORD_NOC(3, "Landlord 0% Vacancy NOC & Agreement"),
    STAGE_4_FURNITURE_HANDOVER(4, "Furniture Exchange Verification"),
    STAGE_5_KEYS_HANDOVER(5, "Simultaneous Key Handover (Move-in)");

    private final int stageNumber;
    private final String description;

    TransitionStage(int stageNumber, String description) {
        this.stageNumber = stageNumber;
        this.description = description;
    }

    public int getStageNumber() {
        return stageNumber;
    }

    public String getDescription() {
        return description;
    }
}
