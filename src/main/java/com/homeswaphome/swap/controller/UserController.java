package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.dto.response.UserProfileResponseDto;
import com.homeswaphome.swap.security.UserPrincipal;
import com.homeswaphome.swap.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@Tag(name = "User Profile", description = "Current tenant profile and account details")
@SecurityRequirement(name = "bearerAuth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    @Operation(summary = "Get current authenticated tenant profile", description = "Retrieves profile along with UserHas and UserWants")
    public ResponseEntity<ApiResponse<UserProfileResponseDto>> getCurrentUser(
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.homeswaphome.swap.exception.UnauthorizedException("User is not authenticated");
        }
        UserProfileResponseDto profile = userService.getUserProfile(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(profile));
    }

    @GetMapping("/{userId}")
    @Operation(summary = "Get specific candidate profile by ID")
    public ResponseEntity<ApiResponse<UserProfileResponseDto>> getUserById(@PathVariable Long userId) {
        UserProfileResponseDto profile = userService.getUserProfile(userId);
        return ResponseEntity.ok(ApiResponse.success(profile));
    }
}
