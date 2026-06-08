package com.tisha.devflow.organization.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class OrganizationResponse {

    private UUID id;

    private String name;

    private String slug;

    private String plan;
}