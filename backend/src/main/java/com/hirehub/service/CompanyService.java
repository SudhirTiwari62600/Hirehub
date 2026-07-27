package com.hirehub.service;

import com.hirehub.dto.CompanyRequest;
import com.hirehub.dto.CompanyResponse;

import java.util.List;

public interface CompanyService {
    List<CompanyResponse> getAllCompanies();
    CompanyResponse getCompanyById(Long id);
    CompanyResponse createCompany(CompanyRequest request, Long ownerId);
    CompanyResponse updateCompany(Long id, CompanyRequest request, Long ownerId);
    void deleteCompany(Long id, Long ownerId);
    CompanyResponse getMyCompany(Long ownerId);
}
