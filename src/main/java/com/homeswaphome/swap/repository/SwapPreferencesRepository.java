package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.SwapPreferences;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SwapPreferencesRepository extends JpaRepository<SwapPreferences, Long> {

    Optional<SwapPreferences> findByUserId(Long userId);
}
