package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByExternalId(String externalId);

    Boolean existsByEmail(String email);

    List<User> findByIdNot(Long userId);

    @org.springframework.data.jpa.repository.Query("SELECT DISTINCT u FROM User u LEFT JOIN FETCH u.property p LEFT JOIN FETCH u.swapPreferences sp WHERE u.id != :userId")
    List<User> findCandidatesExcludingUser(@org.springframework.data.repository.query.Param("userId") Long userId);
}
