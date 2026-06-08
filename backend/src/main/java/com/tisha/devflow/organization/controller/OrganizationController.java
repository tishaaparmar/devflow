package com.tisha.devflow.organization.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.organization.dto.CreateOrganizationRequest;
import com.tisha.devflow.organization.dto.OrganizationResponse;
import com.tisha.devflow.organization.service.OrganizationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/organizations")
@RequiredArgsConstructor
public class OrganizationController {

    private final OrganizationService organizationService;

    @PostMapping
    @PreAuthorize("permitAll()")
    public ApiResponse<OrganizationResponse> createOrganization(
            @Valid
            @RequestBody CreateOrganizationRequest request
    ) {

        return ApiResponse.<OrganizationResponse>builder()
                .success(true)
                .message("Organization created successfully")
                .data(
                        organizationService.createOrganization(request)
                )
                .build();
    }

    @GetMapping
public ApiResponse<List<OrganizationResponse>>
getAllOrganizations() {

    return ApiResponse
            .<List<OrganizationResponse>>builder()
            .success(true)
            .message("Organizations fetched successfully")
            .data(
                    organizationService
                            .getAllOrganizations()
            )
            .build();
}

@GetMapping("/{id}")
public ApiResponse<OrganizationResponse>
getOrganizationById(
        @PathVariable UUID id
) {

    return ApiResponse
            .<OrganizationResponse>builder()
            .success(true)
            .message("Organization fetched successfully")
            .data(
                    organizationService
                            .getOrganizationById(id)
            )
            .build();
}

@DeleteMapping("/{organizationId}")
public ApiResponse<String> deleteOrganization(
        @PathVariable UUID organizationId
) {

    organizationService.deleteOrganization(organizationId);

    return ApiResponse.<String>builder()
            .success(true)
            .message("Organization deleted successfully")
            .data("Deleted")
            .build();
}

}