package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.response.PropertyResponseDto;
import com.homeswaphome.swap.dto.response.SwapPreferencesResponseDto;
import com.homeswaphome.swap.dto.response.UserProfileResponseDto;
import com.homeswaphome.swap.entity.Property;
import com.homeswaphome.swap.entity.SwapPreferences;
import com.homeswaphome.swap.entity.User;
import com.homeswaphome.swap.exception.ResourceNotFoundException;
import com.homeswaphome.swap.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public UserProfileResponseDto getUserProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        return mapToUserProfileDto(user);
    }

    @Transactional(readOnly = true)
    public User getUserEntity(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
    }

    public UserProfileResponseDto mapToUserProfileDto(User user) {
        UserProfileResponseDto dto = new UserProfileResponseDto();
        dto.setId(user.getId());
        dto.setExternalId(user.getExternalId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setPhone(user.getPhone());
        dto.setAvatar(user.getAvatar());
        dto.setRoleTitle(user.getRoleTitle());
        dto.setCompany(user.getCompany());
        dto.setRole(user.getRole().name());
        dto.setIsVerified(user.getIsVerified());
        dto.setIrisStatus(user.getIrisStatus());
        dto.setTenancyDocVerified(user.getTenancyDocVerified());
        dto.setLandlordConsentReceived(user.getLandlordConsentReceived());
        dto.setRating(user.getRating());
        dto.setSwapsCompleted(user.getSwapsCompleted());
        dto.setRelocationReason(user.getRelocationReason());

        if (user.getProperty() != null) {
            dto.setUserHas(mapToPropertyDto(user.getProperty()));
        }

        if (user.getSwapPreferences() != null) {
            dto.setUserWants(mapToSwapPreferencesDto(user.getSwapPreferences()));
        }

        return dto;
    }

    public PropertyResponseDto mapToPropertyDto(Property property) {
        PropertyResponseDto dto = new PropertyResponseDto();
        dto.setId(property.getId());
        dto.setPropertyCode(property.getPropertyCode());
        dto.setUserId(property.getUser().getId());
        dto.setTitle(property.getTitle());
        dto.setCity(property.getCity());
        dto.setLocality(property.getLocality());
        dto.setSubLocality(property.getSubLocality());
        dto.setAddress(property.getAddress());
        dto.setRent(property.getRent());
        dto.setDeposit(property.getDeposit());
        dto.setBhk(property.getBhk());
        dto.setSqft(property.getSqft());
        dto.setFloor(property.getFloor());
        dto.setFurnishing(property.getFurnishing());
        dto.setAvailableFrom(property.getAvailableFrom());
        dto.setSocietyName(property.getSocietyName());
        dto.setPhotos(property.getPhotos());
        dto.setVibe(property.getVibe());
        dto.setFurnitureToSwap(property.getFurnitureToSwap());
        dto.setAmenities(property.getAmenities());
        dto.setIsBoosted(property.getIsBoosted());
        dto.setBoostExpiresAt(property.getBoostExpiresAt());
        return dto;
    }

    public SwapPreferencesResponseDto mapToSwapPreferencesDto(SwapPreferences pref) {
        SwapPreferencesResponseDto dto = new SwapPreferencesResponseDto();
        dto.setId(pref.getId());
        dto.setUserId(pref.getUser().getId());
        dto.setTargetCity(pref.getTargetCity());
        dto.setPreferredLocalities(pref.getPreferredLocalities());
        dto.setBhk(pref.getBhk());
        dto.setMinRent(pref.getMinRent());
        dto.setMaxRent(pref.getMaxRent());
        dto.setRentParityTolerance(pref.getRentParityTolerance());
        dto.setFurnishing(pref.getFurnishing());
        dto.setMoveInDate(pref.getMoveInDate());
        dto.setPetFriendly(pref.getPetFriendly());
        dto.setFoodPreference(pref.getFoodPreference());
        dto.setAlcoholPolicy(pref.getAlcoholPolicy());
        dto.setNoiseLevel(pref.getNoiseLevel());
        dto.setParkingNeeded(pref.getParkingNeeded());
        dto.setWillingToSwapFurniture(pref.getWillingToSwapFurniture());
        dto.setCustomCriteria(pref.getCustomCriteria());
        dto.setLlmSummaryPrompt(pref.getLlmSummaryPrompt());
        return dto;
    }
}
