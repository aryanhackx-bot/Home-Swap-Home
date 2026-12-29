package com.homeswaphome.swap.dto.response;

import java.time.LocalDateTime;

public class ChatMessageResponseDto {

    private Long id;
    private Long matchRecordId;
    private Long senderId;
    private String senderName;
    private String senderType; // "user", "candidate", "system"
    private String text;
    private String messageType;
    private LocalDateTime sentAt;
    private String formattedTime;

    public ChatMessageResponseDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getMatchRecordId() {
        return matchRecordId;
    }

    public void setMatchRecordId(Long matchRecordId) {
        this.matchRecordId = matchRecordId;
    }

    public Long getSenderId() {
        return senderId;
    }

    public void setSenderId(Long senderId) {
        this.senderId = senderId;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getSenderType() {
        return senderType;
    }

    public void setSenderType(String senderType) {
        this.senderType = senderType;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getMessageType() {
        return messageType;
    }

    public void setMessageType(String messageType) {
        this.messageType = messageType;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }

    public void setSentAt(LocalDateTime sentAt) {
        this.sentAt = sentAt;
    }

    public String getFormattedTime() {
        return formattedTime;
    }

    public void setFormattedTime(String formattedTime) {
        this.formattedTime = formattedTime;
    }
}
