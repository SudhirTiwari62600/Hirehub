-- HireHub Job Board - MySQL Schema (MySQL Workbench compatible)
-- Run this once to create the database. Tables are also auto-managed by
-- Hibernate (ddl-auto: update) but this script is provided for reference
-- and for anyone who wants to provision the schema manually.

CREATE DATABASE IF NOT EXISTS hirehub_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hirehub_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    phone VARCHAR(20),
    profile_image VARCHAR(500),
    resume_url VARCHAR(500),
    created_at DATETIME NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS companies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    logo VARCHAR(500),
    website VARCHAR(255),
    description TEXT,
    location VARCHAR(255),
    owner_id BIGINT NOT NULL,
    CONSTRAINT fk_company_owner FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    salary DOUBLE,
    experience VARCHAR(20),
    location VARCHAR(255) NOT NULL,
    job_type VARCHAR(20) NOT NULL,
    work_mode VARCHAR(20) NOT NULL,
    category VARCHAR(100),
    skills VARCHAR(500),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    company_id BIGINT NOT NULL,
    created_at DATETIME NOT NULL,
    CONSTRAINT fk_job_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    job_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    resume_url VARCHAR(500),
    cover_letter TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'APPLIED',
    applied_at DATETIME NOT NULL,
    UNIQUE KEY uk_job_user (job_id, user_id),
    CONSTRAINT fk_application_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    CONSTRAINT fk_application_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS saved_jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    saved_at DATETIME NOT NULL,
    UNIQUE KEY uk_user_job (user_id, job_id),
    CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_saved_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Helpful indexes for search/filter/sort performance
CREATE INDEX idx_jobs_title ON jobs(title);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_created_at ON jobs(created_at);

-- ============================================================
-- Optional sample seed data (safe to skip)
-- ============================================================
-- INSERT INTO users (name, email, password, role, created_at)
-- VALUES ('Demo Employer', 'employer@hirehub.test',
--         '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5v2/6/xn3Sc4WHW9Y.9YQKMg9YKGO', -- bcrypt hash for "password123"
--         'EMPLOYER', NOW());
