package com.tisha.devflow.sprint.dto;

import com.tisha.devflow.sprint.entity.SprintStatus;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Builder
public class SprintResponse {

    private UUID id;

    private String name;

    private LocalDate startDate;

    private LocalDate endDate;

    private String goal;

    private SprintStatus status;

    private UUID projectId;
}