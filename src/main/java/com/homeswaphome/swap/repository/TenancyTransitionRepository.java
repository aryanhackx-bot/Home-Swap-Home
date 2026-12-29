package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.TenancyTransition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TenancyTransitionRepository extends JpaRepository<TenancyTransition, Long> {

    @Query("SELECT t FROM TenancyTransition t WHERE t.matchRecord.id = :matchRecordId")
    Optional<TenancyTransition> findByMatchRecordId(@Param("matchRecordId") Long matchRecordId);
}
