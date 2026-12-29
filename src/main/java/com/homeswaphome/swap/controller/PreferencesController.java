package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.request.NlpCriteriaRequestDto;
import com.homeswaphome.swap.dto.request.SwapPreferencesRequestDto;
import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.dto.response.SwapPreferencesResponseDto;
import com.homeswaphome.swap.security.UserPrincipal;
import com.homeswaphome.swap.service.SwapPreferencesService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/preferences")
@Tag(name = "Swap Preferences (UserWants & Swap DNA)", description = "Manage target relocation parameters and NLP English criteria")
@SecurityRequirement(name = "bearerAuth")
public class PreferencesController {

    private final SwapPreferencesService preferencesService;

    public PreferencesController(SwapPreferencesService preferencesService) {
        this.preferencesService = preferencesService;
    }

    @GetMapping("/my")
    @Operation(summary = "Get current tenant's swap criteria (UserWants)")
    public ResponseEntity<ApiResponse<SwapPreferencesResponseDto>> getMyPreferences(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        SwapPreferencesResponseDto pref = preferencesService.getMyPreferences(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(pref));
    }

    @PutMapping("/my")
    @Operation(summary = "Update structured swap criteria (city, budget, localities, pet/food vibes)")
    public ResponseEntity<ApiResponse<SwapPreferencesResponseDto>> updateMyPreferences(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody SwapPreferencesRequestDto request) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        SwapPreferencesResponseDto updated = preferencesService.updatePreferences(currentUser.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Preferences updated successfully", updated));
    }

    @PostMapping("/nlp-criteria")
    @Operation(summary = "Add plain English requirement via frosted NLP modal (e.g., 'Need quiet balcony for WFH')")
    public ResponseEntity<ApiResponse<SwapPreferencesResponseDto>> addNlpCriteria(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody NlpCriteriaRequestDto request) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        SwapPreferencesResponseDto updated = preferencesService.addNlpCriteria(currentUser.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("English requirement parsed and appended", updated));
    }

    @DeleteMapping("/nlp-criteria/{index}")
    @Operation(summary = "Remove custom criteria by index")
    public ResponseEntity<ApiResponse<SwapPreferencesResponseDto>> removeNlpCriteria(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable int index) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        SwapPreferencesResponseDto updated = preferencesService.removeNlpCriteria(currentUser.getId(), index);
        return ResponseEntity.ok(ApiResponse.success("Criteria removed", updated));
    }
}
