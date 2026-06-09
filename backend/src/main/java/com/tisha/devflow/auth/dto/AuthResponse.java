package com.tisha.devflow.auth.dto;

import com.tisha.devflow.user.entity.Role;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class AuthResponse {

    private UUID id;

    private String name;

    private String email;

    private Role role;

    private UUID organizationId;

    private String accessToken;

    private String tokenType;
}
