package com.hirehub.dto;

import com.hirehub.entity.Application;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApplicationStatusUpdateRequest {
    @NotNull(message = "Status is required")
    private Application.Status status;
}
