package com.tisha.devflow.task.repository;

import com.tisha.devflow.task.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface TaskRepository
        extends JpaRepository<Task, UUID> {

    List<Task> findBySprintId(UUID sprintId);

    List<Task> findByAssigneeId(UUID assigneeId);

    long count();
}