package com.hirehub.controller;

import com.hirehub.dto.ApplicationRequest;
import com.hirehub.dto.ApplicationResponse;
import com.hirehub.dto.ApplicationStatusUpdateRequest;
import com.hirehub.security.UserPrincipal;
import com.hirehub.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/api/jobs/{id}/apply")
    public ResponseEntity<ApplicationResponse> apply(@PathVariable Long id,
                                                       @RequestBody(required = false) ApplicationRequest request,
                                                       @AuthenticationPrincipal UserPrincipal principal) {
        ApplicationRequest req = request != null ? request : new ApplicationRequest();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(applicationService.applyToJob(id, req, principal.getId()));
    }

    @GetMapping("/api/applications")
    public ResponseEntity<List<ApplicationResponse>> getApplications(
            @RequestParam(required = false) Long jobId,
            @AuthenticationPrincipal UserPrincipal principal) {

        boolean isEmployer = "EMPLOYER".equals(principal.getRole().name());

        if (jobId != null) {
            return ResponseEntity.ok(applicationService.getApplicationsForJob(jobId, principal.getId()));
        }
        if (isEmployer) {
            return ResponseEntity.ok(applicationService.getApplicationsForEmployer(principal.getId()));
        }
        return ResponseEntity.ok(applicationService.getApplicationsForCandidate(principal.getId()));
    }

    @PatchMapping("/api/applications/{id}")
    public ResponseEntity<ApplicationResponse> updateStatus(@PathVariable Long id,
                                                              @Valid @RequestBody ApplicationStatusUpdateRequest request,
                                                              @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(applicationService.updateStatus(id, request.getStatus(), principal.getId()));
    }

    @DeleteMapping("/api/applications/{id}")
    public ResponseEntity<Void> withdraw(@PathVariable Long id, @AuthenticationPrincipal UserPrincipal principal) {
        applicationService.withdrawApplication(id, principal.getId());
        return ResponseEntity.noContent().build();
    }
}
