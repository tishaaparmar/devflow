package com.tisha.devflow.project.service;

import com.tisha.devflow.organization.entity.Organization;
import com.tisha.devflow.organization.repository.OrganizationRepository;
import com.tisha.devflow.project.dto.CreateProjectRequest;
import com.tisha.devflow.project.dto.ProjectResponse;
import com.tisha.devflow.project.entity.Project;
import com.tisha.devflow.project.entity.ProjectStatus;
import com.tisha.devflow.project.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;

    private final OrganizationRepository organizationRepository;
    public ProjectResponse createProject(
            CreateProjectRequest request
    ) {

        Organization organization =
                organizationRepository.findById(
                        request.getOrganizationId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Organization not found"
                        )
                );

        Project project =
                Project.builder()
                        .name(request.getName())
                        .description(
                                request.getDescription()
                        )
                        .status(ProjectStatus.PLANNING)
                        .organization(organization)
                        .build();

        Project saved = projectRepository.save(project);

return ProjectResponse.builder()
        .id(saved.getId())
        .name(saved.getName())
        .description(saved.getDescription())
        .status(saved.getStatus())
        .organizationId(
                saved.getOrganization().getId()
        )
        .build();
    }

    public Page<ProjectResponse>
    getProjectsByOrganization(
            UUID organizationId,
            int page,
            int size
    ) {

        return projectRepository
                .findByOrganizationId(
                        organizationId,
                        PageRequest.of(page, size)
                )
                .map(project -> ProjectResponse.builder()
        .id(project.getId())
        .name(project.getName())
        .description(project.getDescription())
        .status(project.getStatus())
        .organizationId(
                project.getOrganization().getId()
        )
        .build()
);
    }
}
