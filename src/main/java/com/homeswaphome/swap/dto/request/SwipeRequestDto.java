package com.homeswaphome.swap.dto.request;

import com.homeswaphome.swap.entity.MatchStatus;
import jakarta.validation.constraints.NotNull;

public class SwipeRequestDto {

    @NotNull(message = "Candidate ID is required")
    private Long candidateId;

    @NotNull(message = "Swipe action is required (LIKED, PASSED, SUPER_SWAPPED)")
    private MatchStatus action;

    public SwipeRequestDto() {
    }

    public SwipeRequestDto(Long candidateId, MatchStatus action) {
        this.candidateId = candidateId;
        this.action = action;
    }

    public Long getCandidateId() {
        return candidateId;
    }

    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public MatchStatus getAction() {
        return action;
    }

    public void setAction(MatchStatus action) {
        this.action = action;
    }
}
