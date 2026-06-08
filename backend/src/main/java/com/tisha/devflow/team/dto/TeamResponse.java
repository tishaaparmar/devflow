package com.tisha.devflow.team.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class TeamResponse {

    private UUID id;

    private String name;

    private UUID organizationId;
}