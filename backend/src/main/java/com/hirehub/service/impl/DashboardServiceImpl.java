package com.hirehub.service.impl;

import com.hirehub.dto.ApplicationResponse;
import com.hirehub.dto.CandidateDashboardResponse;
import com.hirehub.dto.EmployerDashboardResponse;
import com.hirehub.entity.Application;
import com.hirehub.entity.Company;
import com.hirehub.entity.Job;
import com.hirehub.entity.User;
import com.hirehub.exception.ResourceNotFoundException;
import com.hirehub.repository.*;
import com.hirehub.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final ApplicationRepository applicationRepository;
    private final SavedJobRepository savedJobRepository;
    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;

    @Override
    public CandidateDashboardResponse getCandidateDashboard(Long candidateId) {
        User user = userRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        List<Application> applications = applicationRepository.findByUserId(candidateId);
        long totalApplications = applications.size();
        long savedJobsCount = savedJobRepository.countByUserId(candidateId);

        List<ApplicationResponse> recent = applications.stream()
                .sorted(Comparator.comparing(Application::getAppliedAt).reversed())
                .limit(5)
                .map(this::toApplicationResponse)
                .toList();

        boolean resumeUploaded = user.getResumeUrl() != null && !user.getResumeUrl().isBlank();
        int completion = calculateCompletion(user);

        return CandidateDashboardResponse.builder()
                .totalApplications(totalApplications)
                .savedJobsCount(savedJobsCount)
                .recentApplications(recent)
                .resumeUploaded(resumeUploaded)
                .profileCompletion(completion)
                .build();
    }

    @Override
    public EmployerDashboardResponse getEmployerDashboard(Long employerId) {
        Company company = companyRepository.findFirstByOwnerId(employerId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Please create a company profile to view your dashboard"));

        List<Job> jobs = jobRepository.findByCompanyId(company.getId());
        long totalJobs = jobs.size();
        long activeJobs = jobs.stream().filter(j -> j.getStatus() == Job.Status.ACTIVE).count();
        long closedJobs = jobs.stream().filter(j -> j.getStatus() == Job.Status.CLOSED).count();

        List<Long> jobIds = jobs.stream().map(Job::getId).toList();
        long totalApplicants = applicationRepository.countByJobIdIn(jobIds);

        List<ApplicationResponse> recent = applicationRepository.findByJobIdIn(jobIds).stream()
                .sorted(Comparator.comparing(Application::getAppliedAt).reversed())
                .limit(5)
                .map(this::toApplicationResponse)
                .toList();

        return EmployerDashboardResponse.builder()
                .totalJobs(totalJobs)
                .activeJobs(activeJobs)
                .closedJobs(closedJobs)
                .totalApplicants(totalApplicants)
                .recentApplications(recent)
                .build();
    }

    private int calculateCompletion(User user) {
        int total = 5;
        int filled = 1;
        if (user.getPhone() != null && !user.getPhone().isBlank()) filled++;
        if (user.getProfileImage() != null && !user.getProfileImage().isBlank()) filled++;
        if (user.getResumeUrl() != null && !user.getResumeUrl().isBlank()) filled++;
        if (user.getEmail() != null && !user.getEmail().isBlank()) filled++;
        return (int) Math.round((filled / (double) total) * 100);
    }

    private ApplicationResponse toApplicationResponse(Application application) {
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
