package com.hirehub.service;

import com.hirehub.dto.SavedJobResponse;

import java.util.List;

public interface SavedJobService {
    SavedJobResponse saveJob(Long jobId, Long userId);
    List<SavedJobResponse> getSavedJobs(Long userId);
    void unsaveJob(Long jobId, Long userId);
}
