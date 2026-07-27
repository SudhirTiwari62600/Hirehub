package com.hirehub.service;

import com.hirehub.dto.JobRequest;
import com.hirehub.dto.JobResponse;
import com.hirehub.dto.PagedResponse;
import com.hirehub.entity.Job;

public interface JobService {

    PagedResponse<JobResponse> searchJobs(
            String keyword, String title, String company, String location,
            Double minSalary, Double maxSalary, Job.Experience experience,
            String category, Job.JobType jobType, Job.WorkMode workMode,
            int page, int size, String sortBy, String sortDir, Long currentUserId);

    JobResponse getJobById(Long id, Long currentUserId);

    JobResponse createJob(JobRequest request, Long employerId);

    JobResponse updateJob(Long id, JobRequest request, Long employerId);

    void deleteJob(Long id, Long employerId);

    JobResponse changeStatus(Long id, Job.Status status, Long employerId);

    java.util.List<JobResponse> getJobsByCompanyOwner(Long employerId);
}
