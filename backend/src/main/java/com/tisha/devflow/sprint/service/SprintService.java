package com.tisha.devflow.sprint.service;

import com.tisha.devflow.project.entity.Project;
import com.tisha.devflow.project.repository.ProjectRepository;
import com.tisha.devflow.sprint.dto.CreateSprintRequest;
import com.tisha.devflow.sprint.dto.SprintResponse;
import com.tisha.devflow.sprint.entity.Sprint;
import com.tisha.devflow.sprint.entity.SprintStatus;
import com.tisha.devflow.sprint.repository.SprintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SprintService {

    private final SprintRepository sprintRepository;
    private final ProjectRepository projectRepository;

    public SprintResponse createSprint(
        CreateSprintRequest request
) {

    Project project =
            projectRepository.findById(
                    request.getProjectId()
            ).orElseThrow(
                    () -> new RuntimeException(
                            "Project not found"
                    )
            );

    Sprint sprint =
            Sprint.builder()
                    .name(request.getName())
                    .goal(request.getGoal())
                    .startDate(request.getStartDate())
                    .endDate(request.getEndDate())
                    .status(SprintStatus.PLANNED)
                    .project(project)
                    .build();

    Sprint saved =
            sprintRepository.save(sprint);

    return SprintResponse.builder()
            .id(saved.getId())
            .name(saved.getName())
            .goal(saved.getGoal())
            .startDate(saved.getStartDate())
            .endDate(saved.getEndDate())
            .status(saved.getStatus())
            .projectId(
                    saved.getProject().getId()
            )
            .build();
}

public List<SprintResponse>
getSprintsByProject(
        UUID projectId
) {

    return sprintRepository
            .findByProjectId(projectId)
            .stream()
            .map(sprint ->
                    SprintResponse.builder()
                            .id(sprint.getId())
                            .name(sprint.getName())
                            .goal(sprint.getGoal())
                            .startDate(
                                    sprint.getStartDate()
                            )
                            .endDate(
                                    sprint.getEndDate()
                            )
                            .status(
                                    sprint.getStatus()
                            )
                            .projectId(
                                    sprint.getProject()
                                            .getId()
                            )
                            .build()
            )
            .toList();
}

public void startSprint(
        UUID sprintId
) {

    Sprint sprint =
            sprintRepository.findById(
                    sprintId
            ).orElseThrow();

    boolean activeExists =
            sprintRepository
                    .existsByProjectIdAndStatus(
                            sprint.getProject()
                                    .getId(),
                            SprintStatus.ACTIVE
                    );

    if (activeExists) {
        throw new RuntimeException(
                "Project already has an active sprint"
        );
    }

    sprint.setStatus(
            SprintStatus.ACTIVE
    );

    sprintRepository.save(sprint);
}

public void completeSprint(
        UUID sprintId
) {

    Sprint sprint =
            sprintRepository.findById(
                    sprintId
            ).orElseThrow();

    sprint.setStatus(
            SprintStatus.COMPLETED
    );

    sprintRepository.save(sprint);
}

}