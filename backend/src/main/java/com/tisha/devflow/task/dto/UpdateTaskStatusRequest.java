package com.tisha.devflow.task.dto;

import com.tisha.devflow.task.entity.TaskStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateTaskStatusRequest {

    private TaskStatus status;
}