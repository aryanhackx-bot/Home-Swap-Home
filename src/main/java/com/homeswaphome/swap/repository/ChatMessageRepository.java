package com.homeswaphome.swap.repository;

import com.homeswaphome.swap.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    @Query("SELECT m FROM ChatMessage m WHERE m.matchRecord.id = :matchRecordId ORDER BY m.sentAt ASC")
    List<ChatMessage> findByMatchRecordIdOrderBySentAtAsc(@Param("matchRecordId") Long matchRecordId);
}
