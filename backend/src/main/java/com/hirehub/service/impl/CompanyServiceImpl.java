package com.hirehub.service.impl;

import com.hirehub.dto.CompanyRequest;
import com.hirehub.dto.CompanyResponse;
import com.hirehub.entity.Company;
import com.hirehub.entity.Job;
import com.hirehub.exception.BadRequestException;
import com.hirehub.exception.ResourceNotFoundException;
import com.hirehub.exception.UnauthorizedActionException;
import com.hirehub.repository.CompanyRepository;
import com.hirehub.repository.JobRepository;
import com.hirehub.service.CompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;

    @Override
    public List<CompanyResponse> getAllCompanies() {
        return companyRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    public CompanyResponse getCompanyById(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with id: " + id));
        return toResponse(company);
    }

    @Override
    @Transactional
    public CompanyResponse createCompany(CompanyRequest request, Long ownerId) {
        if (companyRepository.findFirstByOwnerId(ownerId).isPresent()) {
            throw new BadRequestException("You already have a company profile");
        }
        Company company = Company.builder()
                .name(request.getName())
                .logo(request.getLogo())
                .website(request.getWebsite())
                .description(request.getDescription())
                .location(request.getLocation())
                .ownerId(ownerId)
                .build();
        company = companyRepository.save(company);
        return toResponse(company);
    }

    @Override
    @Transactional
    public CompanyResponse updateCompany(Long id, CompanyRequest request, Long ownerId) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with id: " + id));
        if (!company.getOwnerId().equals(ownerId)) {
            throw new UnauthorizedActionException("You do not have permission to modify this company");
        }
        company.setName(request.getName());
        company.setLogo(request.getLogo());
        company.setWebsite(request.getWebsite());
        company.setDescription(request.getDescription());
        company.setLocation(request.getLocation());
        company = companyRepository.save(company);
        return toResponse(company);
    }

    @Override
    @Transactional
    public void deleteCompany(Long id, Long ownerId) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found with id: " + id));
        if (!company.getOwnerId().equals(ownerId)) {
            throw new UnauthorizedActionException("You do not have permission to delete this company");
        }
        companyRepository.delete(company);
    }

    @Override
    public CompanyResponse getMyCompany(Long ownerId) {
        Company company = companyRepository.findFirstByOwnerId(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("No company profile found. Please create one."));
        return toResponse(company);
    }

    private CompanyResponse toResponse(Company company) {
        long activeJobs = jobRepository.countByCompanyIdAndStatus(company.getId(), Job.Status.ACTIVE);
        return CompanyResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .logo(company.getLogo())
                .website(company.getWebsite())
                .description(company.getDescription())
                .location(company.getLocation())
                .ownerId(company.getOwnerId())
                .activeJobsCount(activeJobs)
                .build();
    }
}
