package com.tisha.devflow.project.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.project.dto.CreateProjectRequest;
import com.tisha.devflow.project.dto.ProjectResponse;
import com.tisha.devflow.project.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    public ApiResponse<ProjectResponse>
    createProject(
            @Valid
            @RequestBody CreateProjectRequest request
    ) {

        return ApiResponse.<ProjectResponse>builder()
                .success(true)
                .message(
                        "Project created successfully"
                )
                .data(
                        projectService.createProject(
                                request
                        )
                )
                .build();
    }

    @GetMapping("/organization/{organizationId}")
    public ApiResponse<Page<ProjectResponse>>
    getProjectsByOrganization(
            @PathVariable UUID organizationId,
            @RequestParam(defaultValue = "0")
            int page,
            @RequestParam(defaultValue = "10")
            int size
    ) {

        return ApiResponse
                .<Page<ProjectResponse>>builder()
                .success(true)
                .message("Projects fetched")
                .data(
                        projectService
                                .getProjectsByOrganization(
                                        organizationId,
                                        page,
                                        size
                                )
                )
                .build();
    }
}
