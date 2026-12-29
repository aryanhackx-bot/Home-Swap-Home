package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.request.SendMessageRequest;
import com.homeswaphome.swap.dto.response.ChatMessageResponseDto;
import com.homeswaphome.swap.entity.BilateralMatchRecord;
import com.homeswaphome.swap.entity.ChatMessage;
import com.homeswaphome.swap.entity.User;
import com.homeswaphome.swap.exception.ResourceNotFoundException;
import com.homeswaphome.swap.repository.BilateralMatchRepository;
import com.homeswaphome.swap.repository.ChatMessageRepository;
import com.homeswaphome.swap.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private final ChatMessageRepository chatMessageRepository;
    private final BilateralMatchRepository matchRepository;
    private final UserRepository userRepository;

    public ChatService(ChatMessageRepository chatMessageRepository,
                       BilateralMatchRepository matchRepository,
                       UserRepository userRepository) {
        this.chatMessageRepository = chatMessageRepository;
        this.matchRepository = matchRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<ChatMessageResponseDto> getMessagesForMatch(Long matchId, Long currentUserId) {
        List<ChatMessage> messages = chatMessageRepository.findByMatchRecordIdOrderBySentAtAsc(matchId);
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("h:mm a");

        return messages.stream().map(msg -> {
            ChatMessageResponseDto dto = new ChatMessageResponseDto();
            dto.setId(msg.getId());
            dto.setMatchRecordId(matchId);
            if (msg.getSender() != null) {
                dto.setSenderId(msg.getSender().getId());
                dto.setSenderName(msg.getSender().getName());
                dto.setSenderType(msg.getSender().getId().equals(currentUserId) ? "user" : "candidate");
            } else {
                dto.setSenderType("system");
                dto.setSenderName("Home-Swap-Home System");
            }
            dto.setText(msg.getText());
            dto.setMessageType(msg.getMessageType());
            dto.setSentAt(msg.getSentAt());
            dto.setFormattedTime(msg.getSentAt() != null ? msg.getSentAt().format(formatter) : "Now");
            return dto;
        }).collect(Collectors.toList());
    }

    @Transactional
    public ChatMessageResponseDto sendMessage(Long matchId, Long senderUserId, SendMessageRequest request) {
        BilateralMatchRecord match = matchRepository.findById(matchId)
                .orElseThrow(() -> new ResourceNotFoundException("Match", "id", matchId));
        User sender = userRepository.findById(senderUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", senderUserId));

        ChatMessage message = new ChatMessage();
        message.setMatchRecord(match);
        message.setSender(sender);
        message.setSenderType("USER");
        message.setText(request.getText());
        message.setMessageType(request.getMessageType() != null ? request.getMessageType() : "TEXT");

        ChatMessage saved = chatMessageRepository.save(message);

        ChatMessageResponseDto dto = new ChatMessageResponseDto();
        dto.setId(saved.getId());
        dto.setMatchRecordId(matchId);
        dto.setSenderId(sender.getId());
        dto.setSenderName(sender.getName());
        dto.setSenderType("user");
        dto.setText(saved.getText());
        dto.setMessageType(saved.getMessageType());
        dto.setSentAt(saved.getSentAt());
        dto.setFormattedTime("Just now");
        return dto;
    }
}
