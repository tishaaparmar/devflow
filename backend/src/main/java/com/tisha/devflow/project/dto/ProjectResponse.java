package com.tisha.devflow.project.dto;

import com.tisha.devflow.project.entity.ProjectStatus;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class ProjectResponse {

    private UUID id;

    private String name;

    private String description;

    private ProjectStatus status;

    private UUID organizationId;
}