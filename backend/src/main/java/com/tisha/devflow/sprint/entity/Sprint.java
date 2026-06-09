package com.tisha.devflow.sprint.entity;

import com.tisha.devflow.common.entity.BaseEntity;
import com.tisha.devflow.project.entity.Project;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "sprints")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Sprint extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String name;

    private LocalDate startDate;

    private LocalDate endDate;

    private String goal;

    @Enumerated(EnumType.STRING)
    private SprintStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    private Project project;
}