package com.tisha.devflow.task.dto;

import com.tisha.devflow.task.entity.TaskPriority;
import com.tisha.devflow.task.entity.TaskStatus;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class TaskResponse {

    private UUID id;

    private String taskKey;

    private String title;

    private String description;

    private Integer storyPoints;

    private TaskStatus status;

    private TaskPriority priority;

    private UUID sprintId;

    private UUID assigneeId;
}