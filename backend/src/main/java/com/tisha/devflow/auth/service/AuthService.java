package com.tisha.devflow.auth.service;

import com.tisha.devflow.auth.dto.AuthResponse;
import com.tisha.devflow.auth.dto.LoginRequest;
import com.tisha.devflow.auth.dto.RegisterRequest;
import com.tisha.devflow.common.exception.BadRequestException;
import com.tisha.devflow.common.exception.UnauthorizedException;
import com.tisha.devflow.security.JwtService;
import com.tisha.devflow.user.entity.Role;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String INVALID_CREDENTIALS = "Invalid email or password";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail().trim().toLowerCase())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.DEVELOPER)
                .active(true)
                .build();

        User savedUser = userRepository.save(user);
        return buildAuthResponse(savedUser);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository
                .findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new UnauthorizedException(INVALID_CREDENTIALS));

        if (Boolean.FALSE.equals(user.getActive())) {
            throw new UnauthorizedException("Account is disabled");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new UnauthorizedException(INVALID_CREDENTIALS);
        }

        return buildAuthResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse me() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new UnauthorizedException("Not authenticated");
        }

        String email = authentication.getName();
        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));

        return buildAuthResponseWithoutToken(user);
    }

    private AuthResponse buildAuthResponse(User user) {
        String token = jwtService.generateToken(user);
        return toAuthResponse(user, token);
    }

    private AuthResponse buildAuthResponseWithoutToken(User user) {
        return toAuthResponse(user, null);
    }

    private AuthResponse toAuthResponse(User user, String token) {
        UUID organizationId = user.getOrganization() != null
                ? user.getOrganization().getId()
                : null;

        AuthResponse.AuthResponseBuilder builder = AuthResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .organizationId(organizationId)
                .tokenType("Bearer");

        if (token != null) {
            builder.accessToken(token);
        }

        return builder.build();
    }
}
