package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.request.PropertyRequestDto;
import com.homeswaphome.swap.dto.response.PropertyResponseDto;
import com.homeswaphome.swap.entity.Property;
import com.homeswaphome.swap.entity.User;
import com.homeswaphome.swap.exception.ResourceNotFoundException;
import com.homeswaphome.swap.repository.PropertyRepository;
import com.homeswaphome.swap.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    public PropertyService(PropertyRepository propertyRepository, UserRepository userRepository, UserService userService) {
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
        this.userService = userService;
    }

    @Transactional(readOnly = true)
    public PropertyResponseDto getMyProperty(Long userId) {
        Property property = propertyRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found for user ID: " + userId));

        return userService.mapToPropertyDto(property);
    }

    @Transactional
    public PropertyResponseDto createOrUpdateProperty(Long userId, PropertyRequestDto request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Property property = propertyRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Property p = new Property();
                    p.setUser(user);
                    p.setPropertyCode("prop-" + UUID.randomUUID().toString().substring(0, 8));
                    return p;
                });

        property.setTitle(request.getTitle());
        property.setCity(request.getCity());
        property.setLocality(request.getLocality());
        property.setSubLocality(request.getSubLocality());
        property.setAddress(request.getAddress());
        property.setRent(request.getRent());
        property.setDeposit(request.getDeposit());
        property.setBhk(request.getBhk());
        property.setSqft(request.getSqft());
        property.setFloor(request.getFloor());
        property.setFurnishing(request.getFurnishing());
        property.setAvailableFrom(request.getAvailableFrom());
        property.setSocietyName(request.getSocietyName());

        if (request.getPhotos() != null && !request.getPhotos().isEmpty()) {
            property.setPhotos(request.getPhotos());
        }

        if (request.getVibe() != null) {
            property.setVibe(request.getVibe());
        }

        if (request.getFurnitureToSwap() != null) {
            property.setFurnitureToSwap(request.getFurnitureToSwap());
        }

        if (request.getAmenities() != null) {
            property.setAmenities(request.getAmenities());
        }

        Property saved = propertyRepository.save(property);
        return userService.mapToPropertyDto(saved);
    }

    @Transactional
    public PropertyResponseDto boostVisibility(Long userId) {
        Property property = propertyRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found for user ID: " + userId));

        property.setIsBoosted(true);
        property.setBoostExpiresAt(LocalDateTime.now().plusDays(7));

        Property saved = propertyRepository.save(property);
        return userService.mapToPropertyDto(saved);
    }
}
