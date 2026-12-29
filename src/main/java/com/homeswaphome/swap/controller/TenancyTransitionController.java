package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.dto.response.LandlordNocResponseDto;
import com.homeswaphome.swap.dto.response.TenancyTransitionResponseDto;
import com.homeswaphome.swap.service.TenancyTransitionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/transitions")
@Tag(name = "Tenancy Transition Pipeline (5-Stages)", description = "Pipeline stages, landlord 0% vacancy guarantee NOC draft, and agreement transfer")
@SecurityRequirement(name = "bearerAuth")
public class TenancyTransitionController {

    private final TenancyTransitionService transitionService;

    public TenancyTransitionController(TenancyTransitionService transitionService) {
        this.transitionService = transitionService;
    }

    @GetMapping("/{matchId}")
    @Operation(summary = "Get current 5-stage transition status for a match")
    public ResponseEntity<ApiResponse<TenancyTransitionResponseDto>> getTransitionStatus(
            @PathVariable Long matchId) {
        TenancyTransitionResponseDto dto = transitionService.getTransitionStatus(matchId);
        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    @PostMapping("/{matchId}/advance")
    @Operation(summary = "Advance pipeline to next stage (e.g. Stage 2 -> Stage 3 Landlord NOC)")
    public ResponseEntity<ApiResponse<TenancyTransitionResponseDto>> advanceStage(
            @PathVariable Long matchId) {
        TenancyTransitionResponseDto dto = transitionService.advanceStage(matchId);
        return ResponseEntity.ok(ApiResponse.success("Pipeline advanced to next stage", dto));
    }

    @GetMapping("/{matchId}/landlord-noc")
    @Operation(summary = "Generate and preview Tri-Party Landlord NOC with 0% Vacancy Guarantee")
    public ResponseEntity<ApiResponse<LandlordNocResponseDto>> generateLandlordNoc(
            @PathVariable Long matchId) {
        LandlordNocResponseDto noc = transitionService.generateLandlordNoc(matchId);
        return ResponseEntity.ok(ApiResponse.success(noc));
    }
}
