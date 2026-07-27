package com.hirehub.controller;

import com.hirehub.dto.CandidateDashboardResponse;
import com.hirehub.dto.EmployerDashboardResponse;
import com.hirehub.security.UserPrincipal;
import com.hirehub.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/candidate")
    public ResponseEntity<CandidateDashboardResponse> candidateDashboard(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(dashboardService.getCandidateDashboard(principal.getId()));
    }

    @GetMapping("/employer")
    public ResponseEntity<EmployerDashboardResponse> employerDashboard(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(dashboardService.getEmployerDashboard(principal.getId()));
    }
}
