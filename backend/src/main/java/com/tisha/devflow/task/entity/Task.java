package com.tisha.devflow.task.entity;

import com.tisha.devflow.common.entity.BaseEntity;
import com.tisha.devflow.sprint.entity.Sprint;
import com.tisha.devflow.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "tasks")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Task extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String taskKey;

    private String title;

    @Column(length = 5000)
    private String description;

    private Integer storyPoints;

    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    @Enumerated(EnumType.STRING)
    private TaskPriority priority;

    @ManyToOne(fetch = FetchType.LAZY)
    private Sprint sprint;

    @ManyToOne(fetch = FetchType.LAZY)
    private User assignee;
}