package com.hirehub.service.impl;

import com.hirehub.dto.JobResponse;
import com.hirehub.dto.SavedJobResponse;
import com.hirehub.entity.Company;
import com.hirehub.entity.Job;
import com.hirehub.entity.SavedJob;
import com.hirehub.exception.BadRequestException;
import com.hirehub.exception.ResourceNotFoundException;
import com.hirehub.repository.CompanyRepository;
import com.hirehub.repository.JobRepository;
import com.hirehub.repository.SavedJobRepository;
import com.hirehub.service.SavedJobService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SavedJobServiceImpl implements SavedJobService {

    private final SavedJobRepository savedJobRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;

    @Override
    @Transactional
    public SavedJobResponse saveJob(Long jobId, Long userId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + jobId));

        savedJobRepository.findByUserIdAndJobId(userId, jobId).ifPresent(s -> {
            throw new BadRequestException("Job already saved");
        });

        SavedJob savedJob = SavedJob.builder().userId(userId).jobId(jobId).build();
        savedJob = savedJobRepository.save(savedJob);

        return SavedJobResponse.builder()
                .id(savedJob.getId())
                .job(toJobResponse(job, true))
                .savedAt(savedJob.getSavedAt())
                .build();
    }

    @Override
    public List<SavedJobResponse> getSavedJobs(Long userId) {
        return savedJobRepository.findByUserId(userId).stream()
                .map(saved -> {
                    Optional<Job> job = jobRepository.findById(saved.getJobId());
                    return SavedJobResponse.builder()
                            .id(saved.getId())
                            .job(job.map(j -> toJobResponse(j, true)).orElse(null))
                            .savedAt(saved.getSavedAt())
                            .build();
                })
                .filter(r -> r.getJob() != null)
                .toList();
    }

    @Override
    @Transactional
    public void unsaveJob(Long jobId, Long userId) {
        savedJobRepository.deleteByUserIdAndJobId(userId, jobId);
    }

    private JobResponse toJobResponse(Job job, boolean saved) {
        Optional<Company> company = companyRepository.findById(job.getCompanyId());
        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .salary(job.getSalary())
                .experience(job.getExperience())
                .location(job.getLocation())
                .jobType(job.getJobType())
                .workMode(job.getWorkMode())
                .category(job.getCategory())
                .skills(job.getSkills())
                .status(job.getStatus())
                .companyId(job.getCompanyId())
                .companyName(company.map(Company::getName).orElse("Unknown"))
                .companyLogo(company.map(Company::getLogo).orElse(null))
                .createdAt(job.getCreatedAt())
                .saved(saved)
                .applied(false)
                .build();
    }
}
