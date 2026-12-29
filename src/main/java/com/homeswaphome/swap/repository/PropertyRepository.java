package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {

    Optional<Property> findByUserId(Long userId);

    Optional<Property> findByPropertyCode(String propertyCode);

    List<Property> findByCityIgnoreCase(String city);

    List<Property> findByCityIgnoreCaseAndRentBetween(String city, Double minRent, Double maxRent);
}
