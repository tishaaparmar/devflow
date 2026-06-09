package com.tisha.devflow.sprint.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
public class CreateSprintRequest {

    private String name;

    private LocalDate startDate;

    private LocalDate endDate;

    private String goal;

    private UUID projectId;
}