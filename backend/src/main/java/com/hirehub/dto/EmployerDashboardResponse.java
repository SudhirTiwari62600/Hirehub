package com.hirehub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployerDashboardResponse {
    private long totalJobs;
    private long activeJobs;
    private long closedJobs;
    private long totalApplicants;
    private List<ApplicationResponse> recentApplications;
}
