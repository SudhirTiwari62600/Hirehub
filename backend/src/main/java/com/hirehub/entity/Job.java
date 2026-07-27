package com.hirehub.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 5000)
    private String description;

    private Double salary;

    @Enumerated(EnumType.STRING)
    private Experience experience;

    @Column(nullable = false)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private JobType jobType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private WorkMode workMode;

    private String category;

    @Column(length = 500)
    private String skills;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Status status = Status.ACTIVE;

    @Column(nullable = false)
    private Long companyId;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public enum Experience { FRESHER, JUNIOR, MID, SENIOR, LEAD }
    public enum JobType { FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP }
    public enum WorkMode { REMOTE, HYBRID, ONSITE }
    public enum Status { ACTIVE, CLOSED }
}
