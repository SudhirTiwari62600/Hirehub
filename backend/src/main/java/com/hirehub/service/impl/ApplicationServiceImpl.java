package com.hirehub.service.impl;

import com.hirehub.dto.ApplicationRequest;
import com.hirehub.dto.ApplicationResponse;
import com.hirehub.entity.Application;
import com.hirehub.entity.Company;
import com.hirehub.entity.Job;
import com.hirehub.entity.User;
import com.hirehub.exception.BadRequestException;
import com.hirehub.exception.ResourceNotFoundException;
import com.hirehub.exception.UnauthorizedActionException;
import com.hirehub.repository.ApplicationRepository;
import com.hirehub.repository.CompanyRepository;
import com.hirehub.repository.JobRepository;
import com.hirehub.repository.UserRepository;
import com.hirehub.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public ApplicationResponse applyToJob(Long jobId, ApplicationRequest request, Long candidateId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + jobId));

        if (job.getStatus() == Job.Status.CLOSED) {
            throw new BadRequestException("This job is no longer accepting applications");
        }

        applicationRepository.findByJobIdAndUserId(jobId, candidateId).ifPresent(a -> {
            throw new BadRequestException("You have already applied to this job");
        });

        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String resumeUrl = (request.getResumeUrl() != null && !request.getResumeUrl().isBlank())
                ? request.getResumeUrl() : candidate.getResumeUrl();

        if (resumeUrl == null || resumeUrl.isBlank()) {
            throw new BadRequestException("Please upload a resume before applying");
        }

        Application application = Application.builder()
                .jobId(jobId)
                .userId(candidateId)
                .resumeUrl(resumeUrl)
                .coverLetter(request.getCoverLetter())
                .status(Application.Status.APPLIED)
                .build();

        application = applicationRepository.save(application);
        return toResponse(application);
    }

    @Override
    public List<ApplicationResponse> getApplicationsForCandidate(Long candidateId) {
        return applicationRepository.findByUserId(candidateId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public List<ApplicationResponse> getApplicationsForJob(Long jobId, Long employerId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + jobId));
        assertJobOwnership(job, employerId);
        return applicationRepository.findByJobId(jobId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public List<ApplicationResponse> getApplicationsForEmployer(Long employerId) {
        Company company = companyRepository.findFirstByOwnerId(employerId)
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found"));
        List<Long> jobIds = jobRepository.findByCompanyId(company.getId()).stream().map(Job::getId).toList();
        return applicationRepository.findByJobIdIn(jobIds).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public ApplicationResponse updateStatus(Long applicationId, Application.Status status, Long employerId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        Job job = jobRepository.findById(application.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        assertJobOwnership(job, employerId);
        application.setStatus(status);
        application = applicationRepository.save(application);
        return toResponse(application);
    }

    @Override
    @Transactional
    public void withdrawApplication(Long applicationId, Long candidateId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        if (!application.getUserId().equals(candidateId)) {
            throw new UnauthorizedActionException("You cannot withdraw this application");
        }
        applicationRepository.delete(application);
    }

    private void assertJobOwnership(Job job, Long employerId) {
        Company company = companyRepository.findById(job.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
        if (!company.getOwnerId().equals(employerId)) {
            throw new UnauthorizedActionException("You do not have permission to view/manage these applications");
        }
    }

    private ApplicationResponse toResponse(Application application) {
        Optional<Job> job = jobRepository.findById(application.getJobId());
        Optional<User> candidate = userRepository.findById(application.getUserId());
        String companyName = job.flatMap(j -> companyRepository.findById(j.getCompanyId()))
                .map(Company::getName).orElse("Unknown");

        return ApplicationResponse.builder()
                .id(application.getId())
                .jobId(application.getJobId())
                .jobTitle(job.map(Job::getTitle).orElse("Unknown Job"))
                .companyName(companyName)
                .userId(application.getUserId())
                .candidateName(candidate.map(User::getName).orElse("Unknown"))
                .candidateEmail(candidate.map(User::getEmail).orElse("Unknown"))
                .resumeUrl(application.getResumeUrl())
                .coverLetter(application.getCoverLetter())
                .status(application.getStatus())
                .appliedAt(application.getAppliedAt())
                .build();
    }
}
