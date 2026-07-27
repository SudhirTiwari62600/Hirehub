package com.hirehub.controller;

import com.hirehub.dto.SavedJobResponse;
import com.hirehub.security.UserPrincipal;
import com.hirehub.service.SavedJobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved")
@RequiredArgsConstructor
public class SavedJobController {

    private final SavedJobService savedJobService;

    @PostMapping
    public ResponseEntity<SavedJobResponse> saveJob(@RequestParam Long jobId,
                                                     @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(savedJobService.saveJob(jobId, principal.getId()));
    }

    @GetMapping
    public ResponseEntity<List<SavedJobResponse>> getSavedJobs(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(savedJobService.getSavedJobs(principal.getId()));
    }

    @DeleteMapping("/{jobId}")
    public ResponseEntity<Void> unsaveJob(@PathVariable Long jobId,
                                           @AuthenticationPrincipal UserPrincipal principal) {
        savedJobService.unsaveJob(jobId, principal.getId());
        return ResponseEntity.noContent().build();
    }
}
