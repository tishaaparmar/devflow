package com.tisha.devflow.user.service;

import com.tisha.devflow.common.exception.BadRequestException;
import com.tisha.devflow.common.exception.ResourceNotFoundException;
import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;
import com.tisha.devflow.user.dto.UserResponse;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@RequiredArgsConstructor
@Service
public class UserService {

    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;

    public UUID findUserIdByEmail(String email) {
        return userRepository
                .findByEmail(email)
                .map(User::getId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    @Transactional
    public void assignOrganization(UUID userId, UUID organizationId) {
        User user = userRepository
                .findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Organization organization = organizationRepository
                .findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization not found"));

        if (user.getOrganization() != null
                && !user.getOrganization().getId().equals(organizationId)) {
            throw new BadRequestException("User is already assigned to a different organization");
        }

        user.setOrganization(organization);
        userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public List<UserResponse> getUsersByOrganization(UUID organizationId) {
        return userRepository.findByOrganizationId(organizationId).stream()
                .map(user -> UserResponse.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole())
                        .organizationId(user.getOrganization() != null ? user.getOrganization().getId() : null)
                        .build())
                .collect(Collectors.toList());
    }
}
