package com.tisha.devflow.task.dto;

import com.tisha.devflow.task.entity.TaskPriority;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class CreateTaskRequest {

    private String title;

    private String description;

    private Integer storyPoints;

    private TaskPriority priority;

    private UUID sprintId;

    private UUID assigneeId;
}