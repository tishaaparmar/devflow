package com.tisha.devflow.organization.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.tisha.devflow.organization.dto.CreateOrganizationRequest;
import com.tisha.devflow.organization.dto.OrganizationResponse;
import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrganizationService {
    private final OrganizationRepository organizationRepository;

    private String generateSlug(String name) {

    return name
            .toLowerCase()
            .replace(" ", "-");
}
public OrganizationResponse createOrganization(
        CreateOrganizationRequest request
) {

    String slug =
            generateSlug(request.getName());

    if (organizationRepository.existsBySlug(slug)) {
        throw new RuntimeException(
                "Organization slug already exists"
        );
    }

    Organization organization =
            Organization.builder()
                    .name(request.getName())
                    .slug(slug)
                    .plan("FREE")
                    .build();

    Organization saved =
            organizationRepository.save(organization);

    return OrganizationResponse.builder()
            .id(saved.getId())
            .name(saved.getName())
            .slug(saved.getSlug())
            .plan(saved.getPlan())
            .build();
}

public List<OrganizationResponse> getAllOrganizations() {

    return organizationRepository
            .findAll()
            .stream()
            .map(org ->
                    OrganizationResponse.builder()
                            .id(org.getId())
                            .name(org.getName())
                            .slug(org.getSlug())
                            .plan(org.getPlan())
                            .build()
            )
            .toList();
}

public OrganizationResponse getOrganizationById(
        UUID id
) {

    Organization organization =
            organizationRepository
                    .findById(id)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Organization not found"
                            )
                    );

    return OrganizationResponse.builder()
            .id(organization.getId())
            .name(organization.getName())
            .slug(organization.getSlug())
            .plan(organization.getPlan())
            .build();
}

public void deleteOrganization(UUID organizationId) {

    Organization organization =
            organizationRepository.findById(organizationId)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Organization not found"
                            )
                    );

    organizationRepository.delete(organization);
}

}