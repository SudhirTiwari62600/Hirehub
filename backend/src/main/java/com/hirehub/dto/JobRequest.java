package com.hirehub.dto;

import com.hirehub.entity.Job;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class JobRequest {
    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    private Double salary;

    @NotNull(message = "Experience level is required")
    private Job.Experience experience;

    @NotBlank(message = "Location is required")
    private String location;

    @NotNull(message = "Job type is required")
    private Job.JobType jobType;

    @NotNull(message = "Work mode is required")
    private Job.WorkMode workMode;

    private String category;

    private String skills;
}
