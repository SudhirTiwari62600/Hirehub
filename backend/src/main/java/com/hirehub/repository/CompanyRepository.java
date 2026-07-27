package com.hirehub.repository;

import com.hirehub.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompanyRepository extends JpaRepository<Company, Long> {
    List<Company> findByOwnerId(Long ownerId);
    Optional<Company> findFirstByOwnerId(Long ownerId);
}
