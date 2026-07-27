package com.hirehub.repository;

import com.hirehub.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {
    List<Job> findByCompanyId(Long companyId);
    long countByCompanyId(Long companyId);
    long countByCompanyIdAndStatus(Long companyId, Job.Status status);
}
