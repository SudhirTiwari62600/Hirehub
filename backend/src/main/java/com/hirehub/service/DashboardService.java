package com.hirehub.service;

import com.hirehub.dto.CandidateDashboardResponse;
import com.hirehub.dto.EmployerDashboardResponse;

public interface DashboardService {
    CandidateDashboardResponse getCandidateDashboard(Long candidateId);
    EmployerDashboardResponse getEmployerDashboard(Long employerId);
}
