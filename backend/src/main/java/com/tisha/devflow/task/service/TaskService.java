package com.tisha.devflow.task.service;

import com.tisha.devflow.sprint.entity.Sprint;
import com.tisha.devflow.sprint.repository.SprintRepository;
import com.tisha.devflow.task.dto.CreateTaskRequest;
import com.tisha.devflow.task.dto.TaskResponse;
import com.tisha.devflow.task.entity.Task;
import com.tisha.devflow.task.entity.TaskStatus;
import com.tisha.devflow.task.repository.TaskRepository;
import com.tisha.devflow.user.entity.User;
import com.tisha.devflow.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final SprintRepository sprintRepository;
    private final UserRepository userRepository;

    private String generateTaskKey() {

        long nextNumber =
                taskRepository.count() + 1;

        return "TASK-" + nextNumber;
    }

    public TaskResponse createTask(
            CreateTaskRequest request
    ) {

        Sprint sprint =
                sprintRepository.findById(
                        request.getSprintId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Sprint not found"
                        )
                );

        User assignee =
                userRepository.findById(
                        request.getAssigneeId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "User not found"
                        )
                );

        Task task =
                Task.builder()
                        .taskKey(generateTaskKey())
                        .title(request.getTitle())
                        .description(
                                request.getDescription()
                        )
                        .storyPoints(
                                request.getStoryPoints()
                        )
                        .priority(
                                request.getPriority()
                        )
                        .status(TaskStatus.TODO)
                        .sprint(sprint)
                        .assignee(assignee)
                        .build();

        Task saved =
                taskRepository.save(task);

        return mapToResponse(saved);
    }

    public List<TaskResponse> getTasksBySprint(
            UUID sprintId
    ) {

        return taskRepository
                .findBySprintId(sprintId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<TaskResponse> getTasksByAssignee(
            UUID userId
    ) {

        return taskRepository
                .findByAssigneeId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private TaskResponse mapToResponse(
            Task task
    ) {

        return TaskResponse.builder()
                .id(task.getId())
                .taskKey(task.getTaskKey())
                .title(task.getTitle())
                .description(
                        task.getDescription()
                )
                .storyPoints(
                        task.getStoryPoints()
                )
                .status(task.getStatus())
                .priority(task.getPriority())
                .sprintId(
                        task.getSprint().getId()
                )
                .assigneeId(
                        task.getAssignee().getId()
                )
                .build();
    }

    private static final Map<TaskStatus,
            Set<TaskStatus>> VALID_TRANSITIONS =
            Map.of(
                    TaskStatus.TODO,
                    Set.of(
                            TaskStatus.IN_PROGRESS
                    ),

                    TaskStatus.IN_PROGRESS,
                    Set.of(
                            TaskStatus.CODE_REVIEW
                    ),

                    TaskStatus.CODE_REVIEW,
                    Set.of(
                            TaskStatus.TESTING,
                            TaskStatus.IN_PROGRESS
                    ),

                    TaskStatus.TESTING,
                    Set.of(
                            TaskStatus.DONE
                    ),

                    TaskStatus.DONE,
                    Set.of()
            );

    public void updateStatus(
            UUID taskId,
            TaskStatus newStatus
    ) {

        Task task =
                taskRepository.findById(taskId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Task not found"
                                )
                        );

        TaskStatus currentStatus =
                task.getStatus();

        boolean valid =
                VALID_TRANSITIONS
                        .get(currentStatus)
                        .contains(newStatus);

        if (!valid) {

            throw new RuntimeException(
                    "Invalid status transition from "
                            + currentStatus
                            + " to "
                            + newStatus
            );
        }

        task.setStatus(newStatus);

        taskRepository.save(task);
    }

    public void assignTask(
        UUID taskId,
        UUID assigneeId
) {

    Task task =
            taskRepository.findById(taskId)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Task not found"
                            )
                    );

    User user =
            userRepository.findById(assigneeId)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "User not found"
                            )
                    );

    task.setAssignee(user);

    taskRepository.save(task);
}

public TaskResponse getTaskById(
        UUID taskId
) {

    Task task =
            taskRepository.findById(taskId)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Task not found"
                            )
                    );

    return mapToResponse(task);
}

}