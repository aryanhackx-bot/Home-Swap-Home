package com.nobroker.swap.controller;

import com.nobroker.swap.dto.request.SendMessageRequest;
import com.nobroker.swap.dto.response.ApiResponse;
import com.nobroker.swap.dto.response.ChatMessageResponseDto;
import com.nobroker.swap.security.UserPrincipal;
import com.nobroker.swap.service.ChatService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/chats")
@Tag(name = "Swap Chat & Messenger", description = "In-app swap chat messages between paired swap counterparts")
@SecurityRequirement(name = "bearerAuth")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/{matchId}")
    @Operation(summary = "Get conversation message feed for a match")
    public ResponseEntity<ApiResponse<List<ChatMessageResponseDto>>> getChatMessages(
            @PathVariable Long matchId,
            @AuthenticationPrincipal UserPrincipal currentUser) {
        if (currentUser == null) {
            throw new com.nobroker.swap.exception.UnauthorizedException("User is not authenticated");
        }
        List<ChatMessageResponseDto> messages = chatService.getMessagesForMatch(matchId, currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @PostMapping("/{matchId}/messages")
    @Operation(summary = "Send a new message to swap counterpart")
    public ResponseEntity<ApiResponse<ChatMessageResponseDto>> sendMessage(
            @PathVariable Long matchId,
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody SendMessageRequest request) {
        if (currentUser == null) {
            throw new com.nobroker.swap.exception.UnauthorizedException("User is not authenticated");
        }
        ChatMessageResponseDto sent = chatService.sendMessage(matchId, currentUser.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Message sent", sent));
    }
}
