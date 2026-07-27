package com.hirehub.controller;

import com.hirehub.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.hirehub.security.UserPrincipal;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/uploads")
@RequiredArgsConstructor
public class FileUploadController {

    @Value("${app.upload.dir}")
    private String uploadDir;

    @PostMapping("/resume")
    public ResponseEntity<Map<String, String>> uploadResume(@RequestParam("file") MultipartFile file,
                                                              @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(Map.of("url", store(file, "resumes")));
    }

    @PostMapping("/image")
    public ResponseEntity<Map<String, String>> uploadImage(@RequestParam("file") MultipartFile file,
                                                             @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(Map.of("url", store(file, "images")));
    }

    private String store(MultipartFile file, String subDir) {
        if (file.isEmpty()) {
            throw new BadRequestException("Uploaded file is empty");
        }
        try {
            Path dirPath = Paths.get(uploadDir, subDir);
            Files.createDirectories(dirPath);
            String original = file.getOriginalFilename() != null ? file.getOriginalFilename() : "file";
            String filename = UUID.randomUUID() + "-" + original.replaceAll("\\s+", "_");
            Path target = dirPath.resolve(filename);
            file.transferTo(target);
            return "/uploads/" + subDir + "/" + filename;
        } catch (IOException e) {
            throw new BadRequestException("Failed to store file: " + e.getMessage());
        }
    }
}
