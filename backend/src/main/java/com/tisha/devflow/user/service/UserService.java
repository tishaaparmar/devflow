package com.tisha.devflow.user.service;

import com.tisha.devflow.common.exception.BadRequestException;
import com.tisha.devflow.common.exception.ResourceNotFoundException;
import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import java.util.UUID;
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
}
