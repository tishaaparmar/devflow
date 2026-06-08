package com.tisha.devflow.team.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class CreateTeamRequest {

    private String name;

    private UUID organizationId;
}