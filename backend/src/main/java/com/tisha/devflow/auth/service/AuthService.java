package com.tisha.devflow.auth.service;

import com.tisha.devflow.auth.dto.AuthResponse;
import com.tisha.devflow.auth.dto.LoginRequest;
import com.tisha.devflow.auth.dto.RegisterRequest;
import com.tisha.devflow.security.JwtService;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    public AuthResponse register(
        RegisterRequest request
) {

    if (userRepository.existsByEmail(
            request.getEmail()
    )) {

        throw new RuntimeException(
                "Email already exists"
        );
    }

    User user = User.builder()
            .name(request.getName())
            .email(request.getEmail())
            .password(
                    passwordEncoder.encode(
                            request.getPassword()
                    )
            )
            .role(request.getRole())
            .active(true)
            .build();

    userRepository.save(user);

    String token =
            jwtService.generateToken(
                    org.springframework.security.core.userdetails.User
                            .builder()
                            .username(user.getEmail())
                            .password(user.getPassword())
                            .roles(user.getRole().name())
                            .build()
            );

    return AuthResponse.builder()
            .accessToken(token)
            .tokenType("Bearer")
            .build();
}

public AuthResponse login(
        LoginRequest request
) {

    User user =
            userRepository.findByEmail(
                            request.getEmail()
                    )
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "User not found"
                            )
                    );

    boolean matches =
            passwordEncoder.matches(
                    request.getPassword(),
                    user.getPassword()
            );

    if (!matches) {
        throw new RuntimeException(
                "Invalid credentials"
        );
    }

    String token =
            jwtService.generateToken(
                    org.springframework.security.core.userdetails.User
                            .builder()
                            .username(user.getEmail())
                            .password(user.getPassword())
                            .roles(user.getRole().name())
                            .build()
            );

    return AuthResponse.builder()
            .accessToken(token)
            .tokenType("Bearer")
            .build();
}

}