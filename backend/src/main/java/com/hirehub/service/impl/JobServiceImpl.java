package com.hirehub.service.impl;

import com.hirehub.dto.JobRequest;
import com.hirehub.dto.JobResponse;
import com.hirehub.dto.PagedResponse;
import com.hirehub.entity.Company;
import com.hirehub.entity.Job;
import com.hirehub.entity.SavedJob;
import com.hirehub.exception.ResourceNotFoundException;
import com.hirehub.exception.UnauthorizedActionException;
import com.hirehub.repository.ApplicationRepository;
import com.hirehub.repository.CompanyRepository;
import com.hirehub.repository.JobRepository;
import com.hirehub.repository.SavedJobRepository;
import com.hirehub.service.JobService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final SavedJobRepository savedJobRepository;
    private final ApplicationRepository applicationRepository;

    @Override
    public PagedResponse<JobResponse> searchJobs(String keyword, String title, String company, String location,
                                                  Double minSalary, Double maxSalary, Job.Experience experience,
                                                  String category, Job.JobType jobType, Job.WorkMode workMode,
                                                  int page, int size, String sortBy, String sortDir, Long currentUserId) {

        Specification<Job> spec = buildSpecification(keyword, title, location, minSalary, maxSalary,
                experience, category, jobType, workMode);

        // company name filter requires join lookup via companyId list
        if (company != null && !company.isBlank()) {
            List<Long> companyIds = companyRepository.findAll().stream()
                    .filter(c -> c.getName().toLowerCase().contains(company.toLowerCase()))
                    .map(Company::getId)
                    .toList();
            Specification<Job> companySpec = (root, query, cb) ->
                    companyIds.isEmpty() ? cb.disjunction() : root.get("companyId").in(companyIds);
            spec = spec.and(companySpec);
        }

        Sort.Direction direction = "asc".equalsIgnoreCase(sortDir) ? Sort.Direction.ASC : Sort.Direction.DESC;
        String sortField = (sortBy == null || sortBy.isBlank()) ? "createdAt" : sortBy;
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by(direction, sortField));

        Page<Job> jobPage = jobRepository.findAll(spec, pageRequest);

        List<JobResponse> content = jobPage.getContent().stream()
                .map(job -> toResponse(job, currentUserId))
                .toList();

        return PagedResponse.<JobResponse>builder()
                .content(content)
                .page(jobPage.getNumber())
                .size(jobPage.getSize())
                .totalElements(jobPage.getTotalElements())
                .totalPages(jobPage.getTotalPages())
                .last(jobPage.isLast())
                .build();
    }

    private Specification<Job> buildSpecification(String keyword, String title, String location,
                                                    Double minSalary, Double maxSalary, Job.Experience experience,
                                                    String category, Job.JobType jobType, Job.WorkMode workMode) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.isBlank()) {
                String like = "%" + keyword.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("title")), like),
                        cb.like(cb.lower(root.get("description")), like),
                        cb.like(cb.lower(root.get("skills")), like)
                ));
            }
            if (title != null && !title.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%"));
            }
            if (location != null && !location.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("location")), "%" + location.toLowerCase() + "%"));
            }
            if (minSalary != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("salary"), minSalary));
            }
            if (maxSalary != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("salary"), maxSalary));
            }
            if (experience != null) {
                predicates.add(cb.equal(root.get("experience"), experience));
            }
            if (category != null && !category.isBlank()) {
                predicates.add(cb.equal(cb.lower(root.get("category")), category.toLowerCase()));
            }
            if (jobType != null) {
                predicates.add(cb.equal(root.get("jobType"), jobType));
            }
            if (workMode != null) {
                predicates.add(cb.equal(root.get("workMode"), workMode));
            }
            predicates.add(cb.equal(root.get("status"), Job.Status.ACTIVE));

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    @Override
    public JobResponse getJobById(Long id, Long currentUserId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
        return toResponse(job, currentUserId);
    }

    @Override
    @Transactional
    public JobResponse createJob(JobRequest request, Long employerId) {
        Company company = companyRepository.findFirstByOwnerId(employerId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Please create a company profile before posting jobs"));

        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .salary(request.getSalary())
                .experience(request.getExperience())
                .location(request.getLocation())
                .jobType(request.getJobType())
                .workMode(request.getWorkMode())
                .category(request.getCategory())
                .skills(request.getSkills())
                .status(Job.Status.ACTIVE)
                .companyId(company.getId())
                .build();

        job = jobRepository.save(job);
        return toResponse(job, employerId);
    }

    @Override
    @Transactional
    public JobResponse updateJob(Long id, JobRequest request, Long employerId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));

        assertOwnership(job, employerId);

        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setSalary(request.getSalary());
        job.setExperience(request.getExperience());
        job.setLocation(request.getLocation());
        job.setJobType(request.getJobType());
        job.setWorkMode(request.getWorkMode());
        job.setCategory(request.getCategory());
        job.setSkills(request.getSkills());

        job = jobRepository.save(job);
        return toResponse(job, employerId);
    }

    @Override
    @Transactional
    public void deleteJob(Long id, Long employerId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
        assertOwnership(job, employerId);
        jobRepository.delete(job);
    }

    @Override
    @Transactional
    public JobResponse changeStatus(Long id, Job.Status status, Long employerId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
        assertOwnership(job, employerId);
        job.setStatus(status);
        job = jobRepository.save(job);
        return toResponse(job, employerId);
    }

    @Override
    public List<JobResponse> getJobsByCompanyOwner(Long employerId) {
        Company company = companyRepository.findFirstByOwnerId(employerId)
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found"));
        return jobRepository.findByCompanyId(company.getId()).stream()
                .map(job -> toResponse(job, employerId))
                .toList();
    }

    private void assertOwnership(Job job, Long employerId) {
        Company company = companyRepository.findById(job.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
        if (!company.getOwnerId().equals(employerId)) {
            throw new UnauthorizedActionException("You do not have permission to modify this job");
        }
    }

    private JobResponse toResponse(Job job, Long currentUserId) {
        Optional<Company> company = companyRepository.findById(job.getCompanyId());

        boolean saved = false;
        boolean applied = false;
        if (currentUserId != null) {
            saved = savedJobRepository.findByUserIdAndJobId(currentUserId, job.getId()).isPresent();
            applied = applicationRepository.findByJobIdAndUserId(job.getId(), currentUserId).isPresent();
        }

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
                .applied(applied)
                .build();
    }
}
