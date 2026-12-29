package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.request.SwipeRequestDto;
import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.dto.response.CandidateMatchDto;
import com.homeswaphome.swap.entity.BilateralMatchRecord;
import com.homeswaphome.swap.security.UserPrincipal;
import com.homeswaphome.swap.service.BilateralMatchEngineService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/matches")
@Tag(name = "Bilateral Matching Engine", description = "AI bilateral scoring, candidate ranking for CardDeck, and swipe actions")
@SecurityRequirement(name = "bearerAuth")
public class BilateralMatchController {

    private final BilateralMatchEngineService matchEngineService;

    public BilateralMatchController(BilateralMatchEngineService matchEngineService) {
        this.matchEngineService = matchEngineService;
    }

    @GetMapping("/candidates")
    @Operation(summary = "Get bilateral ranked candidates for Tinder-style card deck", 
               description = "Computes bilateral scores evaluating UserHas ⇄ UserWants and returns ordered candidate deck with score breakdown and whyMatch diagnostics")
    public ResponseEntity<ApiResponse<List<CandidateMatchDto>>> getRankedCandidates(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        List<CandidateMatchDto> candidates = matchEngineService.getRankedCandidates(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(candidates));
    }

    @PostMapping("/swipe")
    @Operation(summary = "Process card swipe action (LIKED, PASSED, SUPER_SWAPPED)", 
               description = "If candidate score >= 80% or super-swapped, transitions match to MUTUAL_MATCH and initiates 5-stage tenancy transition")
    public ResponseEntity<ApiResponse<BilateralMatchRecord>> processSwipe(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody SwipeRequestDto swipeRequest) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        BilateralMatchRecord match = matchEngineService.processSwipe(
                currentUser.getId(), swipeRequest.getCandidateId(), swipeRequest.getAction());
        return ResponseEntity.ok(ApiResponse.success("Swipe processed successfully", match));
    }
}
