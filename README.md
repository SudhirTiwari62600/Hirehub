# HireHub – Smart Job Portal

**Find Jobs. Hire Talent. Faster.**

HireHub is a full-stack job portal where employers can post jobs and candidates can search, save, and apply for jobs. It includes secure JWT authentication, role-based access control, a responsive React UI, a documented REST API, and an automated CI/CD pipeline that builds, tests, and deploys the application.

This project was built to satisfy a technical assessment requiring: an AI-assisted build of a business-value web app, version control on Git, an AI-authored CI/CD pipeline, deployment to Vercel, and AI-generated documentation — all of which are covered below.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Tech Stack](#tech-stack)
5. [Folder Structure](#folder-structure)
6. [Installation](#installation)
7. [Environment Variables](#environment-variables)
8. [Database Setup (MySQL Workbench)](#database-setup-mysql-workbench)
9. [API Documentation](#api-documentation)
10. [CI/CD Pipeline](#cicd-pipeline)
11. [Deployment](#deployment)
12. [Screenshots](#screenshots)
13. [Future Improvements](#future-improvements)

---

## Project Overview

| | |
|---|---|
| **Project Name** | HireHub – Smart Job Portal |
| **Objective** | Connect candidates with employers through job search, applications, and hiring pipeline management |
| **Backend** | Java 17, Spring Boot 3, Spring Security, Spring Data JPA |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router |
| **Database** | MySQL 8 (managed via MySQL Workbench) |
| **Auth** | JWT with BCrypt password hashing, role-based authorization |
| **CI/CD** | GitHub Actions → Vercel (frontend) + JAR artifact / deploy hook (backend) |

---

## Features

### Candidate
- Register / Login (JWT)
- Edit profile, upload resume & profile image
- Browse, search, and filter jobs
- View full job details
- Save / unsave jobs
- Apply for jobs with an optional cover letter
- View application history and track status (Applied → Shortlisted → Interview → Hired/Rejected)
- Withdraw an application
- Candidate dashboard with stats: total applications, saved jobs, resume status, profile completion

### Employer
- Register / Login (JWT)
- Create and manage a company profile (logo, website, description, location)
- Post, edit, delete, close/reopen jobs
- View applicants per job or across all jobs
- Shortlist, move to interview, reject, or hire candidates
- Employer dashboard with stats: total/active/closed jobs, total applicants, recent applications

### Platform-wide
- JWT authentication with BCrypt password encryption
- Role-based route protection (`CANDIDATE`, `EMPLOYER`) on both frontend and backend
- Global exception handling with consistent JSON error responses
- CORS configuration for cross-origin frontend/backend deployment
- Bean Validation (`@Valid`) on all write endpoints
- Home page with hero banner, search bar, popular categories, latest jobs, top companies, and newsletter signup
- Fully responsive UI (mobile, tablet, desktop) built with Tailwind CSS

---

## Architecture

```
┌──────────────────┐        HTTPS / JSON        ┌───────────────────────┐
│   React Frontend  │  ───────────────────────►  │   Spring Boot Backend │
│  (Vite + Tailwind) │  ◄───────────────────────  │  (REST API + Spring   │
│  Deployed: Vercel  │        JWT Bearer          │   Security + JPA)     │
└──────────────────┘                            └───────────┬───────────┘
                                                              │ JDBC
                                                              ▼
                                                   ┌───────────────────────┐
                                                   │      MySQL 8 DB       │
                                                   │ (MySQL Workbench)     │
                                                   └───────────────────────┘
```

**Request flow:** The React SPA calls the Spring Boot REST API under `/api/**`, attaching a JWT bearer token (stored in `localStorage`) on every request after login. `JwtAuthFilter` validates the token on each request and populates the Spring Security context, so `@AuthenticationPrincipal` can be used in controllers to identify the current user and their role. Role-based authorization rules are enforced centrally in `SecurityConfig` and additionally checked in the service layer (e.g., only a job's owning employer can edit/delete it).

---

## Tech Stack

**Backend**
- Java 17, Spring Boot 3.3
- Spring Web, Spring Data JPA, Spring Security
- MySQL Connector/J, Hibernate
- JJWT (JSON Web Tokens)
- Lombok
- Maven

**Frontend**
- React 18 + Vite
- Tailwind CSS 3
- React Router v6
- Axios

**DevOps**
- GitHub Actions (CI/CD)
- Vercel (frontend hosting)
- MySQL Workbench (database design/administration)

---

## Folder Structure

```
hirehub/
├── backend/
│   ├── src/main/java/com/hirehub/
│   │   ├── config/          # SecurityConfig, WebConfig (CORS, static resources)
│   │   ├── controller/      # REST controllers (Auth, Job, Company, Application, SavedJob, Dashboard, Upload)
│   │   ├── dto/              # Request/response DTOs
│   │   ├── entity/           # JPA entities (User, Company, Job, Application, SavedJob)
│   │   ├── exception/        # Custom exceptions + GlobalExceptionHandler
│   │   ├── repository/       # Spring Data JPA repositories
│   │   ├── security/         # JwtUtil, JwtAuthFilter, UserPrincipal, CustomUserDetailsService
│   │   ├── service/           # Service interfaces
│   │   │   └── impl/          # Service implementations
│   │   └── HireHubApplication.java
│   ├── src/main/resources/application.yml
│   ├── src/test/             # JUnit tests (H2 in-memory DB)
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── api/              # Axios client + per-resource API modules
│   │   ├── components/
│   │   │   ├── layout/       # Navbar, Footer, DashboardLayout, ProtectedRoute
│   │   │   ├── jobs/         # JobCard, JobFilters
│   │   │   └── ui/           # Spinner, Alert, Badge, EmptyState
│   │   ├── context/          # AuthContext (global auth state)
│   │   ├── pages/
│   │   │   ├── public/       # Home, Jobs, JobDetails, Companies, About, Contact, Login, Register
│   │   │   ├── candidate/    # Dashboard, Profile, AppliedJobs, SavedJobs
│   │   │   └── employer/     # Dashboard, MyJobs, CreateEditJob, Applicants, CompanyProfile
│   │   ├── utils/formatters.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   ├── tailwind.config.js
│   └── package.json
│
├── database/
│   └── schema.sql            # MySQL Workbench-compatible schema (reference / manual setup)
│
├── .github/workflows/ci-cd.yml
└── README.md
```

---

## Installation

### Prerequisites
- Java 17+
- Node.js 18+ and npm
- MySQL 8 (MySQL Workbench recommended for administration)
- Maven 3.9+ (or use the included `mvnw` wrapper if added)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/hirehub.git
cd hirehub
```

### 2. Set up the database
Open **MySQL Workbench**, connect to your local MySQL server, and either:
- Run `database/schema.sql` to create the schema manually, **or**
- Simply create an empty database (`CREATE DATABASE hirehub_db;`) and let Hibernate auto-create tables on first run (`ddl-auto: update` is already configured).

### 3. Run the backend
```bash
cd backend
export DB_USERNAME=root
export DB_PASSWORD=your_mysql_password
export JWT_SECRET=$(openssl rand -hex 32)
mvn spring-boot:run
```
The API will start on `http://localhost:8080`.

### 4. Run the frontend
```bash
cd frontend
cp .env.example .env      # then edit VITE_API_BASE_URL if needed
npm install
npm run dev
```
The app will start on `http://localhost:3000`.

---

## Environment Variables

### Backend (`backend/src/main/resources/application.yml`, overridable via env vars)

| Variable | Description | Default |
|---|---|---|
| `DB_USERNAME` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `root` |
| `JWT_SECRET` | Secret key used to sign JWTs (use a long random string in production) | dev default (**must be changed for production**) |
| `JWT_EXPIRATION` | Token lifetime in milliseconds | `86400000` (24h) |
| `CORS_ORIGINS` | Comma-separated list of allowed frontend origins | `http://localhost:3000,https://hirehub.vercel.app` |
| `UPLOAD_DIR` | Directory for uploaded resumes/images | `uploads` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the deployed backend API | `http://localhost:8080/api` |

---

## Database Setup (MySQL Workbench)

1. Open MySQL Workbench and connect to your MySQL instance.
2. Open `database/schema.sql` (File → Open SQL Script) and execute it — this creates the `hirehub_db` schema and all 5 tables (`users`, `companies`, `jobs`, `applications`, `saved_jobs`) with foreign keys and indexes.
3. Alternatively, just create the empty schema and let Spring Boot's Hibernate `ddl-auto: update` setting generate/update tables automatically on startup — useful during development.
4. Use Workbench's **EER Diagram** tool (Database → Reverse Engineer) to visualize relationships between tables.

**Entity-relationship summary:**
- `users` 1—N `companies` (an employer owns one company profile)
- `companies` 1—N `jobs`
- `users` 1—N `applications` (as candidate), `jobs` 1—N `applications`
- `users` 1—N `saved_jobs`, `jobs` 1—N `saved_jobs`

---

## API Documentation

Base URL: `/api`

### Authentication
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/auth/register` | Register a candidate or employer | Public |
| POST | `/auth/login` | Login and receive a JWT | Public |
| GET | `/auth/profile` | Get the current user's profile | Bearer token |
| PUT | `/auth/profile` | Update profile (name, phone, image, resume URL) | Bearer token |
| POST | `/auth/logout` | Logout (client discards token) | Bearer token |

### Jobs
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/jobs` | Search jobs with filters, pagination, sorting | Public |
| GET | `/jobs/{id}` | Get job details | Public |
| GET | `/jobs/my-jobs` | List jobs posted by the current employer | Employer |
| POST | `/jobs` | Create a job | Employer |
| PUT | `/jobs/{id}` | Update a job | Employer (owner only) |
| DELETE | `/jobs/{id}` | Delete a job | Employer (owner only) |
| PATCH | `/jobs/{id}/status?status=ACTIVE\|CLOSED` | Close/reopen a job | Employer (owner only) |

**Search query params for `GET /jobs`:** `keyword`, `title`, `company`, `location`, `minSalary`, `maxSalary`, `experience`, `category`, `jobType`, `workMode`, `page`, `size`, `sortBy`, `sortDir`

### Companies
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/companies` | List all companies | Public |
| GET | `/companies/{id}` | Get a company profile | Public |
| GET | `/companies/my-company` | Get the current employer's company | Employer |
| POST | `/companies` | Create company profile | Employer |
| PUT | `/companies/{id}` | Update company profile | Employer (owner only) |
| DELETE | `/companies/{id}` | Delete company profile | Employer (owner only) |

### Applications
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/jobs/{id}/apply` | Apply to a job (body: `{ coverLetter, resumeUrl? }`) | Candidate |
| GET | `/applications` | List applications (candidate: own; employer: across their jobs; `?jobId=` to scope to one job) | Bearer token |
| PATCH | `/applications/{id}` | Update application status (body: `{ status }`) | Employer (job owner only) |
| DELETE | `/applications/{id}` | Withdraw an application | Candidate (owner only) |

### Saved Jobs
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/saved?jobId={id}` | Save a job | Candidate |
| GET | `/saved` | List saved jobs | Candidate |
| DELETE | `/saved/{jobId}` | Remove a saved job | Candidate |

### Dashboards
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/dashboard/candidate` | Candidate dashboard stats | Candidate |
| GET | `/dashboard/employer` | Employer dashboard stats | Employer |

### File Uploads
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/uploads/resume` | Upload a resume file (multipart `file`) | Bearer token |
| POST | `/uploads/image` | Upload a profile/company image (multipart `file`) | Bearer token |

All error responses follow a consistent shape:
```json
{
  "timestamp": "2026-07-27T10:15:30",
  "status": 400,
  "error": "Bad Request",
  "message": "You have already applied to this job",
  "path": "/api/jobs/12/apply",
  "fieldErrors": null
}
```

---

## CI/CD Pipeline

The pipeline is defined in `.github/workflows/ci-cd.yml` and runs on every push/PR to `main`:

1. **Backend job** — spins up a MySQL service container, builds the Spring Boot app with Maven, runs the JUnit test suite (against an H2 in-memory DB for isolation), then packages a deployable JAR and uploads it as a build artifact.
2. **Frontend job** — installs dependencies, lints, and builds the React app with Vite, uploading the `dist/` output as a build artifact.
3. **Deploy frontend** — on pushes to `main`, uses the Vercel CLI (`vercel pull` → `vercel build` → `vercel deploy --prebuilt --prod`) to deploy the frontend to production.
4. **Deploy backend** — downloads the built JAR and triggers a deploy hook on your chosen backend host (see below), since Vercel's serverless runtime cannot run a long-lived Spring Boot JVM process.

### Required GitHub Secrets
| Secret | Purpose |
|---|---|
| `VERCEL_TOKEN` | Vercel personal access token |
| `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` | Set via `vercel link`, or passed to `vercel pull` |
| `VITE_API_BASE_URL` | Backend API URL baked into the frontend build |
| `BACKEND_DEPLOY_HOOK_URL` | Optional deploy webhook URL for your backend host (Render/Railway/etc.) |

---

## Deployment

### Frontend → Vercel
1. Import the `frontend/` directory as a Vercel project (Framework Preset: **Vite**).
2. Set the `VITE_API_BASE_URL` environment variable in the Vercel dashboard to your deployed backend URL.
3. Every push to `main` triggers the GitHub Actions workflow, which builds and deploys automatically via the Vercel CLI. You can also connect the Vercel Git integration directly for redundancy.

### Backend → any Java host
Vercel does not run persistent JVM servers, so the Spring Boot API is deployed as a standard Java web service. Recommended options:
- **Render** or **Railway**: point them at the `backend/` folder; they build with Maven and run `java -jar target/hirehub-backend.jar`.
- **AWS Elastic Beanstalk / EC2**: deploy the packaged JAR behind a reverse proxy (Nginx) with a managed MySQL instance (RDS).
- Set the environment variables listed above (`DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `CORS_ORIGINS`, etc.) on whichever host you choose.

### Database
Provision a managed MySQL instance (e.g., PlanetScale, AWS RDS, Railway MySQL) for production, run `database/schema.sql` (or let Hibernate auto-migrate), and point the backend's `DB_USERNAME`/`DB_PASSWORD`/JDBC URL at it.

---

## Screenshots

> Screenshots are best captured after running the app locally (`npm run dev` + `mvn spring-boot:run`) since this is a freshly generated project with no seeded production data yet. Suggested pages to capture for your submission:
> - Home page (hero banner, featured jobs, top companies)
> - Jobs listing page with filters applied
> - Job details page
> - Candidate dashboard
> - Employer dashboard with "My Jobs" and "Applicants" views

---

## Future Improvements

- Email notifications (application received, status changes) via an email service
- AI-powered job recommendations and resume-to-job matching ("AI Suggestions" on the candidate dashboard)
- Employer analytics (application funnel conversion, time-to-hire)
- In-app messaging between candidates and employers
- Refresh tokens + token rotation instead of a single long-lived JWT
- Elasticsearch/OpenSearch-backed job search for typo-tolerant, faceted search at scale
- Automated integration tests (Testcontainers with MySQL) in the CI pipeline
- Rate limiting and audit logging for sensitive endpoints

---

## License

This project was created as part of a technical assessment and is provided as-is for evaluation purposes.
