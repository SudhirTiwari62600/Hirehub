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
public class CandidateDashboardResponse {
    private long totalApplications;
    private long savedJobsCount;
    private List<ApplicationResponse> recentApplications;
    private boolean resumeUploaded;
    private int profileCompletion;
}
