package com.homeswaphome.swap.dto.response;

public class CandidateMatchDto {

    private Long id;
    private Long candidateUserId;
    private String name;
    private String avatar;
    private String roleTitle;
    private String company;
    private Double rating;
    private Integer swapsCompleted;
    private String relocationReason;
    private Boolean isVerified;
    private String irisStatus;

    // What the candidate has (Property)
    private PropertyResponseDto userHas;

    // What the candidate wants (Preferences)
    private SwapPreferencesResponseDto userWants;

    // Bilateral Match Engine Results
    private Integer bilateralScore;
    private Double forwardScore;
    private Double reverseScore;
    private ScoreBreakdownDto breakdown;
    private WhyMatchDto whyMatch;
    private String matchStatus;

    public CandidateMatchDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getCandidateUserId() {
        return candidateUserId;
    }

    public void setCandidateUserId(Long candidateUserId) {
        this.candidateUserId = candidateUserId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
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

    public Integer getBilateralScore() {
        return bilateralScore;
    }

    public void setBilateralScore(Integer bilateralScore) {
        this.bilateralScore = bilateralScore;
    }

    public Double getForwardScore() {
        return forwardScore;
    }

    public void setForwardScore(Double forwardScore) {
        this.forwardScore = forwardScore;
    }

    public Double getReverseScore() {
        return reverseScore;
    }

    public void setReverseScore(Double reverseScore) {
        this.reverseScore = reverseScore;
    }

    public ScoreBreakdownDto getBreakdown() {
        return breakdown;
    }

    public void setBreakdown(ScoreBreakdownDto breakdown) {
        this.breakdown = breakdown;
    }

    public WhyMatchDto getWhyMatch() {
        return whyMatch;
    }

    public void setWhyMatch(WhyMatchDto whyMatch) {
        this.whyMatch = whyMatch;
    }

    public String getMatchStatus() {
        return matchStatus;
    }

    public void setMatchStatus(String matchStatus) {
        this.matchStatus = matchStatus;
    }

    public TenantSummary getTenant() {
        return new TenantSummary(name, roleTitle, company, avatar, rating, swapsCompleted, relocationReason, isVerified, irisStatus);
    }

    public MatchResultSummary getMatchResult() {
        return new MatchResultSummary(bilateralScore, forwardScore, reverseScore, breakdown, whyMatch);
    }

    public static class TenantSummary {
        private String name;
        private String role;
        private String company;
        private String avatar;
        private Double rating;
        private Integer swapsCompleted;
        private String relocationReason;
        private Boolean isVerified;
        private String irisStatus;

        public TenantSummary(String name, String role, String company, String avatar, Double rating,
                             Integer swapsCompleted, String relocationReason, Boolean isVerified, String irisStatus) {
            this.name = name;
            this.role = role;
            this.company = company;
            this.avatar = avatar;
            this.rating = rating;
            this.swapsCompleted = swapsCompleted;
            this.relocationReason = relocationReason;
            this.isVerified = isVerified;
            this.irisStatus = irisStatus;
        }

        public String getName() { return name; }
        public String getRole() { return role; }
        public String getCompany() { return company; }
        public String getAvatar() { return avatar; }
        public Double getRating() { return rating; }
        public Integer getSwapsCompleted() { return swapsCompleted; }
        public String getRelocationReason() { return relocationReason; }
        public Boolean getIsVerified() { return isVerified; }
        public String getIrisStatus() { return irisStatus; }
    }

    public static class MatchResultSummary {
        private Integer bilateralScore;
        private Double forwardScore;
        private Double reverseScore;
        private ScoreBreakdownDto breakdown;
        private WhyMatchDto whyMatch;

        public MatchResultSummary(Integer bilateralScore, Double forwardScore, Double reverseScore,
                                  ScoreBreakdownDto breakdown, WhyMatchDto whyMatch) {
            this.bilateralScore = bilateralScore;
            this.forwardScore = forwardScore;
            this.reverseScore = reverseScore;
            this.breakdown = breakdown;
            this.whyMatch = whyMatch;
        }

        public Integer getBilateralScore() { return bilateralScore; }
        public Double getForwardScore() { return forwardScore; }
        public Double getReverseScore() { return reverseScore; }
        public ScoreBreakdownDto getBreakdown() { return breakdown; }
        public WhyMatchDto getWhyMatch() { return whyMatch; }
    }
}
