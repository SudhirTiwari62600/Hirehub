package com.hirehub.repository;

import com.hirehub.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByUserId(Long userId);
    List<Application> findByJobId(Long jobId);
    List<Application> findByJobIdIn(List<Long> jobIds);
    Optional<Application> findByJobIdAndUserId(Long jobId, Long userId);
    long countByUserId(Long userId);
    long countByJobIdIn(List<Long> jobIds);
}
