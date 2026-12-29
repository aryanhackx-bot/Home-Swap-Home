package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.BilateralMatchRecord;
import com.homeswaphome.swap.entity.MatchStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BilateralMatchRepository extends JpaRepository<BilateralMatchRecord, Long> {

    @Query("SELECT m FROM BilateralMatchRecord m WHERE (m.userA.id = :userAId AND m.userB.id = :userBId) OR (m.userA.id = :userBId AND m.userB.id = :userAId)")
    Optional<BilateralMatchRecord> findMatchBetweenUsers(@Param("userAId") Long userAId, @Param("userBId") Long userBId);

    @Query("SELECT m FROM BilateralMatchRecord m WHERE (m.userA.id = :userId OR m.userB.id = :userId) AND m.status = :status")
    List<BilateralMatchRecord> findByUserIdAndStatus(@Param("userId") Long userId, @Param("status") MatchStatus status);

    @Query("SELECT m FROM BilateralMatchRecord m WHERE m.userA.id = :userId OR m.userB.id = :userId ORDER BY m.bilateralScore DESC")
    List<BilateralMatchRecord> findAllForUserOrderByScore(@Param("userId") Long userId);
}
