package com.hirehub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyResponse {
    private Long id;
    private String name;
    private String logo;
    private String website;
    private String description;
    private String location;
    private Long ownerId;
    private long activeJobsCount;
}
