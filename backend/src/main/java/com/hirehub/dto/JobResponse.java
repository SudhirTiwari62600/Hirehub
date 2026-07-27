package com.hirehub.dto;

import com.hirehub.entity.Job;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobResponse {
    private Long id;
    private String title;
    private String description;
    private Double salary;
    private Job.Experience experience;
    private String location;
    private Job.JobType jobType;
    private Job.WorkMode workMode;
    private String category;
    private String skills;
    private Job.Status status;
    private Long companyId;
    private String companyName;
    private String companyLogo;
    private LocalDateTime createdAt;
    private boolean saved;
    private boolean applied;
}
