package com.tisha.devflow.task.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.task.dto.CreateTaskRequest;
import com.tisha.devflow.task.dto.TaskResponse;
import com.tisha.devflow.task.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.tisha.devflow.task.dto.UpdateTaskStatusRequest;
import com.tisha.devflow.task.dto.AssignTaskRequest;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public ApiResponse<TaskResponse> createTask(
            @RequestBody CreateTaskRequest request
    ) {

        return ApiResponse.<TaskResponse>builder()
                .success(true)
                .message("Task created successfully")
                .data(
                        taskService.createTask(request)
                )
                .build();
    }

    @GetMapping("/sprint/{sprintId}")
    public ApiResponse<List<TaskResponse>>
    getTasksBySprint(
            @PathVariable UUID sprintId
    ) {

        return ApiResponse
                .<List<TaskResponse>>builder()
                .success(true)
                .message("Tasks fetched successfully")
                .data(
                        taskService.getTasksBySprint(
                                sprintId
                        )
                )
                .build();
    }

    @GetMapping("/assignee/{userId}")
    public ApiResponse<List<TaskResponse>>
    getTasksByAssignee(
            @PathVariable UUID userId
    ) {

        return ApiResponse
                .<List<TaskResponse>>builder()
                .success(true)
                .message("Tasks fetched successfully")
                .data(
                        taskService.getTasksByAssignee(
                                userId
                        )
                )
                .build();
    }

    @PatchMapping("/{taskId}/status")
public ApiResponse<String> updateStatus(
        @PathVariable UUID taskId,
        @RequestBody UpdateTaskStatusRequest request
) {

    taskService.updateStatus(
            taskId,
            request.getStatus()
    );

    return ApiResponse.<String>builder()
            .success(true)
            .message("Task status updated")
            .data(
                    request.getStatus().name()
            )
            .build();
}

@PatchMapping("/{taskId}/assign")
public ApiResponse<String> assignTask(
        @PathVariable UUID taskId,
        @RequestBody AssignTaskRequest request
) {

    taskService.assignTask(
            taskId,
            request.getAssigneeId()
    );

    return ApiResponse.<String>builder()
            .success(true)
            .message("Task assigned successfully")
            .data("Assigned")
            .build();
}
@GetMapping("/{taskId}")
public ApiResponse<TaskResponse> getTaskById(
        @PathVariable UUID taskId
) {

    return ApiResponse.<TaskResponse>builder()
            .success(true)
            .message("Task fetched successfully")
            .data(
                    taskService.getTaskById(
                            taskId
                    )
            )
            .build();
}

}