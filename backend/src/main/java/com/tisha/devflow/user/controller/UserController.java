package com.tisha.devflow.user.controller;

import com.tisha.devflow.common.exception.UnauthorizedException;
import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.user.dto.UserResponse;
import com.tisha.devflow.user.service.UserService;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
        UUID authenticatedUserId = getAuthenticatedUserId();
        if (!authenticatedUserId.equals(userId)) {
            throw new UnauthorizedException("You can only assign yourself to an organization");
        }

        userService.assignOrganization(userId, organizationId);

        return ApiResponse.<String>builder()
                .success(true)
                .message("User assigned to organization")
                .data("Success")
                .build();
    }

    @GetMapping("/organization/{organizationId}")
    public ApiResponse<List<UserResponse>> getUsersByOrganization(
            @PathVariable UUID organizationId
    ) {
        return ApiResponse.<List<UserResponse>>builder()
                .success(true)
                .message("Users fetched successfully")
                .data(userService.getUsersByOrganization(organizationId))
                .build();
    }

    private UUID getAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new UnauthorizedException("Not authenticated");
        }

        return userService.findUserIdByEmail(authentication.getName());
    }
}
