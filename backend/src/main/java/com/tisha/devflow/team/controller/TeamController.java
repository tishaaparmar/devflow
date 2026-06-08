package com.tisha.devflow.team.controller;

import com.tisha.devflow.common.response.ApiResponse;
import com.tisha.devflow.team.dto.CreateTeamRequest;
import com.tisha.devflow.team.dto.TeamResponse;
import com.tisha.devflow.team.service.TeamService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/teams")
@RequiredArgsConstructor
public class TeamController {

    private final TeamService teamService;

    @PostMapping
    public ApiResponse<TeamResponse> createTeam(
            @RequestBody CreateTeamRequest request
    ) {

        return ApiResponse.<TeamResponse>builder()
                .success(true)
                .message("Team created successfully")
                .data(
                        teamService.createTeam(request)
                )
                .build();
    }

    @GetMapping("/organization/{organizationId}")
public ApiResponse<List<TeamResponse>>
getTeamsByOrganization(
        @PathVariable UUID organizationId
) {

    return ApiResponse
            .<List<TeamResponse>>builder()
            .success(true)
            .message("Teams fetched successfully")
            .data(
                    teamService.getTeamsByOrganization(
                            organizationId
                    )
            )
            .build();
}

@DeleteMapping("/{teamId}")
public ApiResponse<String> deleteTeam(
        @PathVariable UUID teamId
) {

    teamService.deleteTeam(teamId);

    return ApiResponse.<String>builder()
            .success(true)
            .message("Team deleted successfully")
            .data("Deleted")
            .build();
}

}