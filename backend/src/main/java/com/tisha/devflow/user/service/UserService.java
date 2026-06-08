package com.tisha.devflow.user.service;

import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@RequiredArgsConstructor
@Service
public class UserService {

    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;

    public void assignOrganization(
            UUID userId,
            UUID organizationId
    ) {

        User user =
                userRepository.findById(userId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "User not found"
                                )
                        );

        Organization organization =
                organizationRepository.findById(
                                organizationId
                        )
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Organization not found"
                                )
                        );

        user.setOrganization(organization);

        userRepository.save(user);
    }
}

