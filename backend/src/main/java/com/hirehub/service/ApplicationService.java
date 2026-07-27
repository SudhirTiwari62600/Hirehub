package com.hirehub.service;

import com.hirehub.dto.ApplicationRequest;
import com.hirehub.dto.ApplicationResponse;
import com.hirehub.entity.Application;

import java.util.List;

public interface ApplicationService {
    ApplicationResponse applyToJob(Long jobId, ApplicationRequest request, Long candidateId);
    List<ApplicationResponse> getApplicationsForCandidate(Long candidateId);
    List<ApplicationResponse> getApplicationsForJob(Long jobId, Long employerId);
    List<ApplicationResponse> getApplicationsForEmployer(Long employerId);
    ApplicationResponse updateStatus(Long applicationId, Application.Status status, Long employerId);
    void withdrawApplication(Long applicationId, Long candidateId);
}
