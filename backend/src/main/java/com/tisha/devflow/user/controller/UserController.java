package com.tisha.devflow.user.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PutMapping("/{userId}/organization/{organizationId}")
    public ApiResponse<String> assignOrganization(
            @PathVariable UUID userId,
            @PathVariable UUID organizationId
    ) {

        userService.assignOrganization(
                userId,
                organizationId
        );

        return ApiResponse.<String>builder()
                .success(true)
                .message("User assigned to organization")
                .data("Success")
                .build();
    }
}