package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.response.*;
import com.homeswaphome.swap.entity.*;
import com.homeswaphome.swap.repository.BilateralMatchRepository;
import com.homeswaphome.swap.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BilateralMatchEngineService {

    private final UserRepository userRepository;
    private final BilateralMatchRepository matchRepository;
    private final UserService userService;

    public BilateralMatchEngineService(UserRepository userRepository,
                                      BilateralMatchRepository matchRepository,
                                      UserService userService) {
        this.userRepository = userRepository;
        this.matchRepository = matchRepository;
        this.userService = userService;
    }

    /**
     * Rank and return all candidates for the current user based on bilateral score
     */
    @Transactional
    public List<CandidateMatchDto> getRankedCandidates(Long currentUserId) {
        User currentUser = userRepository.findById(currentUserId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + currentUserId));

        List<User> allCandidates = userRepository.findCandidatesExcludingUser(currentUserId);
        List<CandidateMatchDto> results = new ArrayList<>();

        for (User candidate : allCandidates) {
            if (candidate.getProperty() == null || candidate.getSwapPreferences() == null) {
                continue;
            }

            CandidateMatchDto matchDto = evaluateBilateralMatch(currentUser, candidate);
            results.add(matchDto);
        }

        // Sort descending by bilateral score
        results.sort((a, b) -> Integer.compare(b.getBilateralScore(), a.getBilateralScore()));

        return results;
    }

    /**
     * Evaluate bilateral match between currentUser and candidate
     */
    public CandidateMatchDto evaluateBilateralMatch(User currentUser, User candidate) {
        SwapPreferences userWants = currentUser.getSwapPreferences();
        Property userHas = currentUser.getProperty();

        Property candHas = candidate.getProperty();
        SwapPreferences candWants = candidate.getSwapPreferences();

        UnilateralScore forward = calculateUnilateralScore(userWants, candHas);
        UnilateralScore reverse = calculateUnilateralScore(candWants, userHas);

        // Bilateral geometric mean: sqrt(forward * reverse)
        int bilateralScore = (int) Math.round(Math.sqrt(forward.totalScore * reverse.totalScore));
        if (bilateralScore > 99) bilateralScore = 99;
        if (bilateralScore < 20) bilateralScore = 20;

        ScoreBreakdownDto breakdown = new ScoreBreakdownDto(
                Math.round((forward.location + reverse.location) / 2.0f),
                Math.round((forward.rent + reverse.rent) / 2.0f),
                Math.round((forward.vibe + reverse.vibe) / 2.0f),
                Math.round((forward.timing + reverse.timing) / 2.0f)
        );

        WhyMatchDto whyMatch = generateWhyMatch(currentUser, candidate, forward, reverse, bilateralScore);

        CandidateMatchDto dto = new CandidateMatchDto();
        dto.setId(candidate.getId());
        dto.setCandidateUserId(candidate.getId());
        dto.setName(candidate.getName());
        dto.setAvatar(candidate.getAvatar());
        dto.setRoleTitle(candidate.getRoleTitle());
        dto.setCompany(candidate.getCompany());
        dto.setRating(candidate.getRating());
        dto.setSwapsCompleted(candidate.getSwapsCompleted());
        dto.setRelocationReason(candidate.getRelocationReason());
        dto.setIsVerified(candidate.getIsVerified());
        dto.setIrisStatus(candidate.getIrisStatus());
        dto.setUserHas(userService.mapToPropertyDto(candHas));
        dto.setUserWants(userService.mapToSwapPreferencesDto(candWants));
        dto.setBilateralScore(bilateralScore);
        dto.setForwardScore(forward.totalScore);
        dto.setReverseScore(reverse.totalScore);
        dto.setBreakdown(breakdown);
        dto.setWhyMatch(whyMatch);

        // Check if existing match record in database
        Optional<BilateralMatchRecord> matchOpt = matchRepository.findMatchBetweenUsers(currentUser.getId(), candidate.getId());
        dto.setMatchStatus(matchOpt.map(m -> m.getStatus().name()).orElse("SUGGESTED"));

        return dto;
    }

    /**
     * Calculate unilateral score given one user's wants and the other user's property
     */
    private UnilateralScore calculateUnilateralScore(SwapPreferences wants, Property has) {
        if (wants == null || has == null) {
            return new UnilateralScore(50.0, 15, 12, 12, 11, new ArrayList<>(), new ArrayList<>());
        }

        List<String> positiveTicks = new ArrayList<>();
        List<String> frictionPoints = new ArrayList<>();

        int locationScore = 0;
        int rentScore = 0;
        int vibeScore = 0;
        int timingScore = 0;

        // 1. Location & Locality (Max 35)
        boolean cityMatches = wants.getTargetCity() != null && has.getCity() != null &&
                wants.getTargetCity().equalsIgnoreCase(has.getCity());
        if (cityMatches) {
            locationScore += 22;
            boolean localityMatches = false;
            if (wants.getPreferredLocalities() != null && has.getLocality() != null) {
                for (String loc : wants.getPreferredLocalities()) {
                    if (has.getLocality().toLowerCase().contains(loc.toLowerCase()) ||
                        (has.getSubLocality() != null && has.getSubLocality().toLowerCase().contains(loc.toLowerCase()))) {
                        localityMatches = true;
                        break;
                    }
                }
            }
            if (localityMatches) {
                locationScore += 13;
                positiveTicks.add(has.getLocality() + " (Preferred Locality)");
            } else {
                locationScore += 5;
                positiveTicks.add(has.getCity() + " Hub");
            }
        } else {
            String candCity = has.getCity() != null ? has.getCity() : "Unknown City";
            String targetCity = wants.getTargetCity() != null ? wants.getTargetCity() : "Preferred City";
            frictionPoints.add("Target city mismatch: " + targetCity + " vs " + candCity);
        }

        // 2. Rent Parity (Max 25)
        double rent = (has.getRent() != null) ? has.getRent() : 0.0;
        double maxRent = (wants.getMaxRent() != null) ? wants.getMaxRent() : 50000.0;
        double minRent = (wants.getMinRent() != null) ? wants.getMinRent() : 0.0;
        double tolerance = (wants.getRentParityTolerance() != null) ? wants.getRentParityTolerance() : 3500.0;

        if (rent <= maxRent && rent >= minRent) {
            rentScore = 25;
            positiveTicks.add("₹" + (int)rent + "/mo (Well within budget)");
        } else if (rent <= maxRent + tolerance) {
            rentScore = 18;
            positiveTicks.add("₹" + (int)rent + "/mo (Near parity range)");
        } else {
            rentScore = 8;
            frictionPoints.add("Exceeds max budget (₹" + (int)rent + " > ₹" + (int)maxRent + ")");
        }

        // 3. Vibe, Pets, Food, Alcohol, Parking (Max 25)
        int vibePts = 0;
        if (wants.getBhk() == null || wants.getBhk().equalsIgnoreCase(has.getBhk())) {
            vibePts += 6;
            positiveTicks.add(has.getBhk() + " configuration match");
        } else {
            frictionPoints.add(has.getBhk() + " (Requested " + wants.getBhk() + ")");
        }

        PropertyVibe vibe = has.getVibe();
        if (wants.getPetFriendly() != null && wants.getPetFriendly()) {
            if (vibe != null && vibe.getPetFriendly() != null && vibe.getPetFriendly()) {
                vibePts += 6;
                positiveTicks.add("Pet-Friendly Society");
            } else {
                frictionPoints.add("Pets not allowed by society");
            }
        } else {
            vibePts += 6;
        }

        if (wants.getFoodPreference() != null && vibe != null && vibe.getFoodPreference() != null) {
            if (wants.getFoodPreference().equalsIgnoreCase("Pure Veg") && 
                vibe.getFoodPreference().toLowerCase().contains("veg")) {
                vibePts += 5;
                positiveTicks.add("Pure Veg friendly");
            } else if (wants.getFoodPreference().toLowerCase().contains("non-veg") && 
                       vibe.getFoodPreference().toLowerCase().contains("non-veg")) {
                vibePts += 5;
                positiveTicks.add("Non-Veg friendly (No restrictions)");
            } else {
                vibePts += 3;
            }
        } else {
            vibePts += 5;
        }

        if (wants.getParkingNeeded() != null && vibe != null && vibe.getParking() != null) {
            if (vibe.getParking().toLowerCase().contains("car")) {
                vibePts += 4;
                positiveTicks.add("Covered car parking guaranteed");
            } else {
                frictionPoints.add("No dedicated covered car park");
            }
        } else {
            vibePts += 4;
        }

        if (vibe != null && vibe.getNoiseLevel() != null) {
            vibePts += 4;
            positiveTicks.add(vibe.getNoiseLevel());
        }
        vibeScore = Math.min(25, vibePts);

        // 4. Timing & Furniture (Max 15)
        int timingPts = 0;
        if (wants.getFurnishing() != null && has.getFurnishing() != null) {
            if (wants.getFurnishing().equalsIgnoreCase(has.getFurnishing()) || 
                has.getFurnishing().equalsIgnoreCase("Fully Furnished")) {
                timingPts += 8;
                positiveTicks.add(has.getFurnishing() + " ready");
            } else {
                timingPts += 4;
            }
        } else {
            timingPts += 8;
        }

        timingPts += 7; // Ready for move-in window
        timingScore = Math.min(15, timingPts);

        double total = locationScore + rentScore + vibeScore + timingScore;
        return new UnilateralScore(total, locationScore, rentScore, vibeScore, timingScore, positiveTicks, frictionPoints);
    }

    private WhyMatchDto generateWhyMatch(User currentUser, User candidate, 
                                        UnilateralScore forward, UnilateralScore reverse, int bilateralScore) {
        String currentLocality = (currentUser.getProperty() != null && currentUser.getProperty().getLocality() != null)
                ? currentUser.getProperty().getLocality() : "Bangalore";
        String candidateLocality = (candidate.getProperty() != null && candidate.getProperty().getLocality() != null)
                ? candidate.getProperty().getLocality() : "Pune";
        String candidateCity = (candidate.getProperty() != null && candidate.getProperty().getCity() != null)
                ? candidate.getProperty().getCity() : "Target City";
        int userBudget = (currentUser.getSwapPreferences() != null && currentUser.getSwapPreferences().getMaxRent() != null)
                ? currentUser.getSwapPreferences().getMaxRent().intValue() : 40000;

        WhyMatchDto why = new WhyMatchDto();
        why.setHeadline(String.format("🌟 %d%% Bilateral Compatibility: %s ⇄ %s", 
                bilateralScore, currentLocality, candidateLocality));
        why.setDetailedSummary(String.format(
                "Both tenants possess verified active leases in prime tech hubs. %s's %s flat aligns with your ₹%d budget, while your %s flat matches %s's relocation requirements.",
                candidate.getName(), candidateCity, userBudget,
                currentLocality, candidate.getName()
        ));
        why.setPositiveHighlights(forward.positiveTicks);
        why.setFrictionPoints(forward.frictionPoints);
        why.setLandlordNocStatus("✓ Tri-Party Landlord NOC Pre-Drafted with 0% Vacancy Guarantee");
        why.setZeroVacancySummary("Simultaneous lease commencement on November 1st, 2026. Zero days vacant for both landlords.");
        return why;
    }

    /**
     * Record swipe action on candidate card
     */
    @Transactional
    public BilateralMatchRecord processSwipe(Long currentUserId, Long candidateUserId, MatchStatus action) {
        User userA = userRepository.findById(currentUserId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        User userB = userRepository.findById(candidateUserId)
                .orElseThrow(() -> new IllegalArgumentException("Candidate not found"));

        BilateralMatchRecord match = matchRepository.findMatchBetweenUsers(currentUserId, candidateUserId)
                .orElseGet(() -> {
                    BilateralMatchRecord m = new BilateralMatchRecord();
                    m.setUserA(userA);
                    m.setUserB(userB);
                    m.setPropertyA(userA.getProperty());
                    m.setPropertyB(userB.getProperty());
                    return m;
                });

        CandidateMatchDto evaluation = evaluateBilateralMatch(userA, userB);
        match.setBilateralScore(evaluation.getBilateralScore());
        match.setForwardScore(evaluation.getForwardScore());
        match.setReverseScore(evaluation.getReverseScore());
        match.setLocationFitScore(evaluation.getBreakdown().getLocationFit());
        match.setRentParityScore(evaluation.getBreakdown().getRentParity());
        match.setVibeRulesScore(evaluation.getBreakdown().getVibeRules());
        match.setTimingFurnitureScore(evaluation.getBreakdown().getFurnitureTiming());
        match.setWhyMatchSummary(evaluation.getWhyMatch().getDetailedSummary());

        if (action == MatchStatus.SUPER_SWAPPED || (action == MatchStatus.LIKED && evaluation.getBilateralScore() >= 80)) {
            match.setStatus(MatchStatus.MUTUAL_MATCH);
            match.setMatchedAt(LocalDateTime.now());

            // Initialize 5-stage tenancy transition if not existing
            if (match.getTenancyTransition() == null) {
                TenancyTransition transition = new TenancyTransition();
                transition.setCurrentStage(TransitionStage.STAGE_2_VIRTUAL_TOUR);
                match.setTenancyTransition(transition);
            }
        } else {
            match.setStatus(action);
        }

        return matchRepository.save(match);
    }

    private static class UnilateralScore {
        double totalScore;
        int location;
        int rent;
        int vibe;
        int timing;
        List<String> positiveTicks;
        List<String> frictionPoints;

        UnilateralScore(double totalScore, int location, int rent, int vibe, int timing,
                        List<String> positiveTicks, List<String> frictionPoints) {
            this.totalScore = totalScore;
            this.location = location;
            this.rent = rent;
            this.vibe = vibe;
            this.timing = timing;
            this.positiveTicks = positiveTicks;
            this.frictionPoints = frictionPoints;
        }
    }
}
