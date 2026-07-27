package com.hirehub.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CompanyRequest {
    @NotBlank(message = "Company name is required")
    private String name;

    private String logo;
    private String website;
    private String description;
    private String location;
}
