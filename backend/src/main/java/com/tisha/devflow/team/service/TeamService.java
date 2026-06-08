package com.tisha.devflow.team.service;

import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;
import com.tisha.devflow.team.dto.CreateTeamRequest;
import com.tisha.devflow.team.dto.TeamResponse;
import com.tisha.devflow.team.entity.Team;
import com.tisha.devflow.team.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final OrganizationRepository organizationRepository;

    public TeamResponse createTeam(
            CreateTeamRequest request
    ) {

        Organization organization =
                organizationRepository.findById(
                        request.getOrganizationId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Organization not found"
                        )
                );

        Team team = Team.builder()
                .name(request.getName())
                .organization(organization)
                .build();

        Team saved =
                teamRepository.save(team);

        return TeamResponse.builder()
                .id(saved.getId())
                .name(saved.getName())
                .organizationId(
                        organization.getId()
                )
                .build();
    }

    public List<TeamResponse> getTeamsByOrganization(
        UUID organizationId
) {

    return teamRepository
            .findByOrganizationId(organizationId)
            .stream()
            .map(team ->
                    TeamResponse.builder()
                            .id(team.getId())
                            .name(team.getName())
                            .organizationId(
                                    team.getOrganization().getId()
                            )
                            .build()
            )
            .toList();
}

public void deleteTeam(
        UUID teamId
) {

    Team team =
            teamRepository.findById(teamId)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Team not found"
                            )
                    );

    teamRepository.delete(team);
}

}