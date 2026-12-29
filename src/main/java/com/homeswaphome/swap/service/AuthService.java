package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.request.LoginRequest;
import com.homeswaphome.swap.dto.request.RegisterRequest;
import com.homeswaphome.swap.dto.response.AuthResponse;
import com.homeswaphome.swap.entity.Role;
import com.homeswaphome.swap.entity.User;
import com.homeswaphome.swap.exception.BadRequestException;
import com.homeswaphome.swap.repository.UserRepository;
import com.homeswaphome.swap.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository,
                       PasswordEncoder passwordEncoder, JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email address is already in use!");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ROLE_TENANT);
        user.setRoleTitle(request.getRoleTitle() != null ? request.getRoleTitle() : "Tenant");
        user.setCompany(request.getCompany());
        user.setAvatar(request.getAvatar() != null ? request.getAvatar() : 
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80");
        user.setExternalId("user-" + UUID.randomUUID().toString().substring(0, 8));
        user.setIsVerified(true);
        user.setRelocationReason(request.getRelocationReason());

        User savedUser = userRepository.save(user);

        String jwt = tokenProvider.generateTokenFromUserId(savedUser.getId(), savedUser.getEmail());

        return new AuthResponse(jwt, savedUser.getId(), savedUser.getName(), savedUser.getEmail(),
                savedUser.getRole().name(), savedUser.getIsVerified());
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid credentials"));

        String jwt = tokenProvider.generateToken(authentication);

        return new AuthResponse(jwt, user.getId(), user.getName(), user.getEmail(),
                user.getRole().name(), user.getIsVerified());
    }
}
