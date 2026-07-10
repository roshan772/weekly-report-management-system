package com.weeklyreport.weeklyreport.entity;

import com.weeklyreport.weeklyreport.entity.enums.ReportStatus;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "weekly_reports",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {
                        "user_id",
                        "project_id",
                        "week_start_date",
                        "week_end_date"
                })
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class WeeklyReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="user_id", nullable=false)
    private User user;

    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="project_id", nullable=false)
    private Project project;

    @Column(name = "week_start_date", nullable=false)
    private LocalDate weekStartDate;

    @Column(name = "week_end_date", nullable=false)
    private LocalDate weekEndDate;

    @Column(columnDefinition = "TEXT", nullable=false)
    private String tasksCompleted;

    @Column(columnDefinition = "TEXT", nullable=false)
    private String tasksPlanned;

    @Column(columnDefinition = "TEXT")
    private String blockers;

    private BigDecimal hoursWorked;

    @Column(columnDefinition = "TEXT")
    private String notesLinks;

    @Enumerated(EnumType.STRING)
    private ReportStatus status = ReportStatus.DRAFT;

    private LocalDateTime submittedAt;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
