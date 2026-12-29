package com.homeswaphome.swap.controller;

import com.homeswaphome.swap.dto.response.ApiResponse;
import com.homeswaphome.swap.service.EcosystemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ecosystem")
@Tag(name = "Swap Ecosystem & Services", description = "Home-Swap-Home Move discounts, Prime Pass tier, and legal lease continuity")
public class EcosystemController {

    private final EcosystemService ecosystemService;

    public EcosystemController(EcosystemService ecosystemService) {
        this.ecosystemService = ecosystemService;
    }

    @GetMapping("/coupons/{code}")
    @Operation(summary = "Validate Packers & Movers swap discount coupon (e.g. HOMESWAP25)")
    public ResponseEntity<ApiResponse<Map<String, Object>>> validateCoupon(@PathVariable String code) {
        Map<String, Object> result = ecosystemService.validateMoversCoupon(code);
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/prime-pass")
    @Operation(summary = "Get Home-Swap-Home Prime Pass subscription benefits and pricing")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPrimePass() {
        Map<String, Object> result = ecosystemService.getPrimePassDetails();
        return ResponseEntity.ok(ApiResponse.success(result));
    }
}
