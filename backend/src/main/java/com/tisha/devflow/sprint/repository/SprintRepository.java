package com.tisha.devflow.sprint.repository;

import com.tisha.devflow.sprint.entity.Sprint;
import com.tisha.devflow.sprint.entity.SprintStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface SprintRepository
        extends JpaRepository<Sprint, UUID> {

    List<Sprint> findByProjectId(UUID projectId);

    boolean existsByProjectIdAndStatus(
            UUID projectId,
            SprintStatus status
    );
}