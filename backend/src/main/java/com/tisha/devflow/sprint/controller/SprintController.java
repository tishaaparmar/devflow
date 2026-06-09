package com.tisha.devflow.sprint.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.sprint.dto.CreateSprintRequest;
import com.tisha.devflow.sprint.dto.SprintResponse;
import com.tisha.devflow.sprint.service.SprintService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/sprints")
@RequiredArgsConstructor
public class SprintController {

    private final SprintService sprintService;

    @PostMapping
    public ApiResponse<SprintResponse> createSprint(
            @RequestBody CreateSprintRequest request
    ) {

        return ApiResponse.<SprintResponse>builder()
                .success(true)
                .message("Sprint created successfully")
                .data(
                        sprintService.createSprint(request)
                )
                .build();
    }

    @GetMapping("/project/{projectId}")
    public ApiResponse<List<SprintResponse>>
    getSprintsByProject(
            @PathVariable UUID projectId
    ) {

        return ApiResponse
                .<List<SprintResponse>>builder()
                .success(true)
                .message("Sprints fetched successfully")
                .data(
                        sprintService.getSprintsByProject(
                                projectId
                        )
                )
                .build();
    }

    @PatchMapping("/{id}/start")
    public ApiResponse<String> startSprint(
            @PathVariable UUID id
    ) {

        sprintService.startSprint(id);

        return ApiResponse.<String>builder()
                .success(true)
                .message("Sprint started successfully")
                .data("ACTIVE")
                .build();
    }

    @PatchMapping("/{id}/complete")
    public ApiResponse<String> completeSprint(
            @PathVariable UUID id
    ) {

        sprintService.completeSprint(id);

        return ApiResponse.<String>builder()
                .success(true)
                .message("Sprint completed successfully")
                .data("COMPLETED")
                .build();
    }
}