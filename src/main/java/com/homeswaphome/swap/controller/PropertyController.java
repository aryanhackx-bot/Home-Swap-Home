package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.request.PropertyRequestDto;
import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.dto.response.PropertyResponseDto;
import com.homeswaphome.swap.security.UserPrincipal;
import com.homeswaphome.swap.service.PropertyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/properties")
@Tag(name = "Properties (UserHas)", description = "Manage tenant's current listed house offered for swap")
@SecurityRequirement(name = "bearerAuth")
public class PropertyController {

    private final PropertyService propertyService;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping("/my")
    @Operation(summary = "Get current tenant's listed property (UserHas)")
    public ResponseEntity<ApiResponse<PropertyResponseDto>> getMyProperty(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        PropertyResponseDto property = propertyService.getMyProperty(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(property));
    }

    @PutMapping("/my")
    @Operation(summary = "Create or update current tenant's listed house")
    public ResponseEntity<ApiResponse<PropertyResponseDto>> updateMyProperty(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody PropertyRequestDto request) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        PropertyResponseDto updated = propertyService.createOrUpdateProperty(currentUser.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Property updated successfully", updated));
    }

    @PostMapping("/my/boost")
    @Operation(summary = "Boost listing visibility across inter-city swappers for 7 days")
    public ResponseEntity<ApiResponse<PropertyResponseDto>> boostVisibility(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        PropertyResponseDto boosted = propertyService.boostVisibility(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Listing visibility boosted ⚡", boosted));
    }
}
