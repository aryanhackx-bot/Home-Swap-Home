package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.request.NlpCriteriaRequestDto;
import com.homeswaphome.swap.dto.request.SwapPreferencesRequestDto;
import com.homeswaphome.swap.dto.response.SwapPreferencesResponseDto;
import com.homeswaphome.swap.entity.SwapPreferences;
import com.homeswaphome.swap.entity.User;
import com.homeswaphome.swap.exception.ResourceNotFoundException;
import com.homeswaphome.swap.repository.SwapPreferencesRepository;
import com.homeswaphome.swap.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;

@Service
public class SwapPreferencesService {

    private final SwapPreferencesRepository preferencesRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    public SwapPreferencesService(SwapPreferencesRepository preferencesRepository,
                                  UserRepository userRepository, UserService userService) {
        this.preferencesRepository = preferencesRepository;
        this.userRepository = userRepository;
        this.userService = userService;
    }

    @Transactional(readOnly = true)
    public SwapPreferencesResponseDto getMyPreferences(Long userId) {
        SwapPreferences pref = preferencesRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Preferences not found for user ID: " + userId));

        return userService.mapToSwapPreferencesDto(pref);
    }

    @Transactional
    public SwapPreferencesResponseDto updatePreferences(Long userId, SwapPreferencesRequestDto request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        SwapPreferences pref = preferencesRepository.findByUserId(userId)
                .orElseGet(() -> {
                    SwapPreferences p = new SwapPreferences();
                    p.setUser(user);
                    return p;
                });

        pref.setTargetCity(request.getTargetCity());
        pref.setPreferredLocalities(request.getPreferredLocalities() != null ? 
                request.getPreferredLocalities() : new ArrayList<>());
        pref.setBhk(request.getBhk());
        pref.setMinRent(request.getMinRent());
        pref.setMaxRent(request.getMaxRent());
        pref.setRentParityTolerance(request.getRentParityTolerance());
        pref.setFurnishing(request.getFurnishing());
        pref.setMoveInDate(request.getMoveInDate());
        pref.setPetFriendly(request.getPetFriendly());
        pref.setFoodPreference(request.getFoodPreference());
        pref.setAlcoholPolicy(request.getAlcoholPolicy());
        pref.setNoiseLevel(request.getNoiseLevel());
        pref.setParkingNeeded(request.getParkingNeeded());
        pref.setWillingToSwapFurniture(request.getWillingToSwapFurniture());

        if (request.getCustomCriteria() != null) {
            pref.setCustomCriteria(request.getCustomCriteria());
        }

        if (request.getLlmSummaryPrompt() != null) {
            pref.setLlmSummaryPrompt(request.getLlmSummaryPrompt());
        }

        SwapPreferences saved = preferencesRepository.save(pref);
        return userService.mapToSwapPreferencesDto(saved);
    }

    @Transactional
    public SwapPreferencesResponseDto addNlpCriteria(Long userId, NlpCriteriaRequestDto request) {
        SwapPreferences pref = preferencesRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Preferences not found for user ID: " + userId));

        String text = request.getText().trim();
        if (!text.isEmpty()) {
            pref.getCustomCriteria().add(text);

            // Simple intelligent keyword inference to tweak underlying parameters
            String lower = text.toLowerCase();
            if (lower.contains("pet") || lower.contains("dog") || lower.contains("cat")) {
                pref.setPetFriendly(true);
            }
            if (lower.contains("pure veg") || lower.contains("jain")) {
                pref.setFoodPreference("Pure Veg");
            } else if (lower.contains("non-veg") || lower.contains("non veg")) {
                pref.setFoodPreference("Non-Veg Friendly");
            }
            if (lower.contains("car park") || lower.contains("covered park")) {
                pref.setParkingNeeded("Covered Car Parking");
            }
            if (lower.contains("quiet") || lower.contains("silent") || lower.contains("peaceful")) {
                pref.setNoiseLevel("Very Peaceful / WFH Haven");
            }
        }

        SwapPreferences saved = preferencesRepository.save(pref);
        return userService.mapToSwapPreferencesDto(saved);
    }

    @Transactional
    public SwapPreferencesResponseDto removeNlpCriteria(Long userId, int index) {
        SwapPreferences pref = preferencesRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Preferences not found for user ID: " + userId));

        if (index >= 0 && index < pref.getCustomCriteria().size()) {
            pref.getCustomCriteria().remove(index);
        }

        SwapPreferences saved = preferencesRepository.save(pref);
        return userService.mapToSwapPreferencesDto(saved);
    }
}
