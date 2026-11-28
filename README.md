# JobHook — Full-Stack Job Portal Application

A responsive full-stack job portal web application connecting job seekers (`APPLICANT`) and recruiters (`EMPLOYER`). Candidates can search and filter opportunities, maintain rich professional profiles, submit applications with PDF resumes, and track interview status, while employers can publish/manage job listings and schedule interviews.

---

## Features

- **Landing Page (`/`)**: Hero search section, company marquee carousel, interactive job category slider, how-it-works guide, user testimonials, and newsletter subscription.
- **Job Discovery (`/find-jobs`)**: Filter jobs by Job Title, Location, Experience, Job Type, and Salary Range (`LPA`) with sorting (`Relevance`, `Most Recent`, `Salary: Low to High`, `Salary: High to Low`).
- **Talent Discovery (`/find-talent`)**: Search candidate profiles by Name, Job Title, Location, Skills, and Years of Experience.
- **Job Details & Application (`/jobs/:id`, `/apply-job/:id`)**: Full job overview, required skills, company info, job bookmarking, PDF resume upload, application preview, and validation.
- **Company & Candidate Profiles (`/company/:name`, `/talent-profile/:id`, `/profile`)**: Interactive profile editor (banner/avatar upload, summary, skills tags, work experience, certifications) and company tabs (`About`, `Jobs`, `Employee`).
- **Employer Job Management (`/post-job/:id`, `/posted-job/:id`)**: Rich-text Tiptap job description editor, Draft/Publish/Close lifecycle, applicant filtering tabs (`Applicants`, `Invited`, `Offered`, `Rejected`), interview scheduling modal, and resume PDF viewer.
- **Applicant History (`/job-history`)**: Track `Applied`, `Saved`, `Offered`, and `Interviewing` applications.
- **Authentication (`/login`, `/signup`)**: Role-based registration (`APPLICANT` / `EMPLOYER`), JWT login, and email OTP password reset flow.
- **Responsive Design**: Adaptive mobile (`360px`–`430px`), tablet (`640px`–`1023px`), and desktop (`1024px+`) layouts with a mobile drawer menu.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS 3, Mantine UI v9 (`core`, `carousel`, `dates`, `form`, `hooks`, `notifications`, `tiptap`), Redux Toolkit, React Router DOM v7, Axios, DOMPurify, Tiptap |
| **Backend** | Java 21, Spring Boot 4 (`4.1.2`), Spring Security, Spring Data MongoDB, Spring Boot Validation, Spring Mail, JJWT (`0.12.7`), Lombok |
| **Database** | MongoDB (auto-indexed collections & atomic sequence generator) |
| **Deployment** | Docker (multi-stage Maven + Eclipse Temurin 21 JRE), Vercel (`vercel.json`), Netlify / Render (`public/_redirects`) |

---

## Folder Structure

```text
JobPortalApplication/
├── .gitignore
├── README.md
├── JobPortal_All_Pages_Screenshots.pdf          # Desktop + Mobile UI screenshot report
├── BackendJobPortal/
│   └── JobPortal/
│       ├── .dockerignore
│       ├── .env.example
│       ├── .gitignore
│       ├── Dockerfile
│       ├── pom.xml
│       └── src/
│           ├── main/java/com/jobportal/
│           │   ├── api/                         # REST controllers (Auth, User, Job, Profile, Notification)
│           │   ├── dto/                         # Request/response DTOs & enums
│           │   ├── entity/                      # MongoDB document entities
│           │   ├── exception/                   # Custom exception classes
│           │   ├── jwt/                         # JWT helper, filter, entry point & user details
│           │   ├── repository/                  # Spring Data MongoDB repositories
│           │   ├── service/                     # Business logic services
│           │   ├── utility/                     # Exception advice, email templates, OTP & sequences
│           │   ├── MyConfig.java                # PasswordEncoder (BCrypt) & AuthenticationManager
│           │   └── SecurityConfig.java          # Stateless JWT & CORS security filter chain
│           └── main/resources/
│               ├── application.properties       # Environment-driven Spring configuration
│               └── ValidationMessages.properties
└── FrontendJobPortal/
    └── job-portal/
        ├── .env.example
        ├── .gitignore
        ├── index.html
        ├── package.json
        ├── tailwind.config.js
        ├── tsconfig.json
        ├── vercel.json                          # Vercel SPA rewrite configuration
        ├── vite.config.mts
        ├── public/
        │   ├── _redirects                       # Netlify / Render SPA rewrite configuration
        │   └── ...                              # Static icons & assets
        └── src/
            ├── Components/                      # Page UI components
            ├── Data/                            # Static reference/dropdown data
            ├── Interceptor/                     # Axios base URL + JWT interceptors
            ├── Pages/                           # Route views
            ├── Services/                        # API clients, route guards & validation
            ├── Slices/                          # Redux Toolkit state slices
            ├── App.tsx
            └── Store.tsx
```

---

## Prerequisites

- **Node.js** 18+ and **npm**
- **Java 21+** (`JDK 21`) and Maven (or the bundled `mvnw` / `mvnw.cmd`)
- **MongoDB** running locally (`mongodb://localhost:27017/jobportal`) or a MongoDB Atlas connection string

---

## Environment Variables

Do **not** commit `.env` files or real credentials. Copy the provided `.env.example` templates and set your own values:

### Frontend ([Frontend `.env.example`](FrontendJobPortal/job-portal/.env.example))

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_API_URL` | Backend REST API base URL (no trailing slash) | `http://localhost:8080` |

### Backend ([Backend `.env.example`](BackendJobPortal/JobPortal/.env.example))

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `PORT` | HTTP server port | `8080` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/jobportal` |
| `MAIL_HOST` | SMTP mail server host | `smtp.gmail.com` |
| `MAIL_PORT` | SMTP mail server port | `587` |
| `MAIL_USERNAME` | SMTP sender username/email | Required for OTP emails |
| `MAIL_PASSWORD` | SMTP app password | Required for OTP emails |
| `JWT_SECRET` | Random secret (`>= 32` chars) for HS256 JWT signing | Required in production |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173` |

---

## Installation & Setup

### 1. Backend Setup

```powershell
cd BackendJobPortal/JobPortal
copy .env.example .env
# Edit .env with your MONGODB_URI, MAIL_USERNAME, MAIL_PASSWORD, and JWT_SECRET
.\mvnw.cmd test-compile
```

### 2. Frontend Setup

```powershell
cd FrontendJobPortal/job-portal
copy .env.example .env
# Note: Use --legacy-peer-deps if running fresh npm install (see Known Issues)
npm install --legacy-peer-deps
```

---

## How to Run

### Development Mode

1. **Start Backend** (port `8080`):
   ```powershell
   cd BackendJobPortal/JobPortal
   .\mvnw.cmd spring-boot:run
   ```
2. **Start Frontend** (port `3000`):
   ```powershell
   cd FrontendJobPortal/job-portal
   npm run dev
   ```
   Open **http://localhost:3000/** in your browser.

### Production Build & Execution

1. **Build Frontend Static Bundle (`dist/`)**:
   ```powershell
   cd FrontendJobPortal/job-portal
   npm run typecheck
   npm run build
   npm run preview
   ```
2. **Build & Run Backend JAR (or Docker)**:
   ```powershell
   cd BackendJobPortal/JobPortal
   .\mvnw.cmd clean package -DskipTests
   java -jar target/JobPortal-0.0.1-SNAPSHOT.jar
   ```
   Or with Docker:
   ```powershell
   docker build -t jobhook-backend ./BackendJobPortal/JobPortal
   docker run -p 8080:8080 --env-file ./BackendJobPortal/JobPortal/.env jobhook-backend
   ```

---

## API Overview

Base URL: `VITE_API_URL` (default `http://localhost:8080`)

| Group | Method & Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /auth/login` | Public | Authenticates email/password and returns JWT |
| **Users** | `POST /users/register` | Public | Registers `APPLICANT` or `EMPLOYER` user & creates profile |
| **Users** | `POST /users/login` | Public | Validates user credentials via `UserService` |
| **Users** | `POST /users/sendOtp/{email}` | Public | Generates 6-digit OTP and sends verification email |
| **Users** | `GET /users/verifyOtp/{email}/{otp}` | Public | Verifies 6-digit OTP code |
| **Users** | `POST /users/changePass` | JWT | Updates user password |
| **Jobs** | `POST /jobs/post` | JWT | Creates or updates a job posting (`ACTIVE` / `DRAFT` / `CLOSED`) |
| **Jobs** | `GET /jobs/getAll` | JWT | Lists all job postings |
| **Jobs** | `GET /jobs/get/{id}` | JWT | Retrieves job details by ID |
| **Jobs** | `POST /jobs/apply/{id}` | JWT | Submits candidate application + Base64 PDF resume |
| **Jobs** | `GET /jobs/postedBy/{id}` | JWT | Lists jobs posted by employer user ID |
| **Jobs** | `POST /jobs/changeAppStatus` | JWT | Updates applicant status & interview schedule |
| **Profiles** | `GET /profiles/get/{id}` | JWT | Fetches user profile by ID |
| **Profiles** | `GET /profiles/getAll` | JWT | Fetches all candidate profiles |
| **Profiles** | `PUT /profiles/update` | JWT | Updates profile info, skills, experience, certifications & avatar |
| **Notifications** | `GET /notification/get/{userId}` | JWT | Fetches unread notifications for user |
| **Notifications** | `PUT /notification/read/{id}` | JWT | Marks a notification as `READ` |

---

## Security

Audit conducted across backend (`Spring Boot`), frontend (`React / Vite`), authentication/session handling, MongoDB data layer, and npm dependencies.

| Issue | Severity | Location | Status | Fix |
| :--- | :--- | :--- | :--- | :--- |
| Hardcoded SMTP email & Gmail App Password | **Critical** | `BackendJobPortal/JobPortal/src/main/resources/application.properties:17-18` | **Fixed** | Moved to `${MAIL_USERNAME:}` and `${MAIL_PASSWORD:}` env vars; rotate exposed Gmail App Password. |
| Unauthenticated password change vs. missing reset proof | **Critical** | `SecurityConfig.java:60-65`, `UserServiceImpl.java:112-127`, `UserAPI.java:40-44` | **Open** | Issue a signed single-use reset token after OTP verification, validate it on `changePass`, and delete used OTPs. |
| Missing object-level authorization (IDOR) & role checks | **High** | `JobAPI.java:24-58`, `ProfileApi.java:40-44`, `NotificationAPI.java:25-34` | **Open** | Enable `@EnableMethodSecurity`, enforce `EMPLOYER`/`APPLICANT` roles, and derive/verify user & profile IDs from JWT `Principal`. |
| Unvalidated & unbounded Base64 uploads (PDF/avatar) | **High** | `ApplicantDTO.java:21,30`, `ProfileDTO.java:25,36`, `JobDTO.java`, `LoginDTO.java` | **Open** | Add `@Valid` + Bean Validation constraints, enforce file size limits, and validate magic bytes (`%PDF`, PNG/JPEG) before saving to MongoDB. |
| No rate limiting or brute-force protection on auth/OTP | **High** | `AuthAPI.java:30-38`, `UserAPI.java:47-61` | **Open** | Add IP/account rate limiting (e.g., Bucket4j/gateway throttling) on login/OTP and add attempt lockouts after failed OTP guesses. |
| Vulnerable npm dependencies (40 advisories; 1 critical, 22 high) | **High** | `FrontendJobPortal/job-portal/package.json`, `package-lock.json` | **Open** | Remove unused legacy `react-scripts`, align `@mantine/*` versions, and upgrade `dompurify` (`<=3.4.16`) & `vite`. |
| Password hash serialized in `UserDTO` JSON responses | **High** | `BackendJobPortal/JobPortal/src/main/java/com/jobportal/dto/UserDTO.java:24` | **Fixed** | Added `@JsonProperty(access = JsonProperty.Access.WRITE_ONLY)` on `password`. |
| Uncaught stack traces & internal exceptions exposed to clients | **Medium** | `ExceptionControllerAdvice.java:40-57`, `JwtAuthenticationEntryPoint.java:36-38`, `JwtAuthenticationFilter.java:58-66` | **Fixed** | Sanitized error responses with `ALLOWED_ERROR_KEYS` allowlist, enabled `server.error.include-stacktrace=never`, and logged errors server-side via SLF4J. |
| Wildcard CORS & missing browser security headers | **Medium** | `BackendJobPortal/JobPortal/src/main/java/com/jobportal/SecurityConfig.java:36-59` | **Fixed** | Replaced wildcard origins with `CORS_ALLOWED_ORIGINS` allowlist, restricted allowed headers, and added `X-Frame-Options: DENY` & `X-Content-Type-Options: nosniff`. |
| Unescaped HTML email body injection in OTP mailer | **Medium** | `BackendJobPortal/JobPortal/src/main/java/com/jobportal/utility/Data.java:7-9` | **Fixed** | Escaped user `name` and `otp` with `HtmlUtils.htmlEscape(...)`. |
| JWT stored in `localStorage` + ephemeral fallback signing key | **Medium** | `JwtSlice.tsx:10`, `AxiosInterceptor.tsx:12`, `JwtHelper.java:37-40` | **Open** | Require non-empty `JWT_SECRET` in production and migrate tokens from `localStorage` to `HttpOnly; Secure; SameSite=Strict` cookies. |
| Missing server-side rich-text sanitization + `dompurify` advisories | **Medium** | `Job.tsx:19,146`, `JobServiceImpl.java:32` | **Open** | Sanitize `JobDTO.description` on backend (e.g., OWASP Java HTML Sanitizer) and upgrade frontend `dompurify`. |
| `.env` files not ignored cleanly across repo | **Medium** | `.gitignore`, `FrontendJobPortal/job-portal/.gitignore`, `BackendJobPortal/JobPortal/.gitignore` | **Fixed** | Ignored `.env` and `.env.*` (preserving `.env.example`), build artifacts, logs, and keystores across root and subprojects. |
| `Long` reference equality bug (`==`) on applicant IDs | **Low** | `BackendJobPortal/JobPortal/src/main/java/com/jobportal/service/JobServiceImpl.java:72,94` | **Fixed** | Replaced `==` with `Objects.equals(...)`. |

---

## Known Issues / Future Improvements

- **Peer dependency conflict in frontend (`ERESOLVE`)**: `@mantine/notifications@^9.7.3` and `@mantine/form@^9.7.4` conflict with `@mantine/core@^9.6.3` during fresh `npm install` (`package-lock.json` resolves cleanly with `npm ci` or `npm install --legacy-peer-deps`). Align all `@mantine/*` packages and remove unused CRA `react-scripts`.
- **Forgot Password Flow Alignment**: [ResetPassword.tsx](FrontendJobPortal/job-portal/src/Components/SignUpLogin/ResetPassword.tsx) calls `POST /users/changePass` while logged out, whereas `SecurityConfig.java` requires authentication on `/users/changePass`. Issuing a short-lived signed reset token upon `/users/verifyOtp` and validating it in `/users/changePass` will complete the secure reset flow.
- **Unauthenticated Job/Company Browsing**: `GET /jobs/getAll`, `GET /jobs/get/{id}`, and `GET /profiles/get/{id}` currently require a JWT on the backend; permitting read-only public listings would allow guests on the landing/search pages to view seeded listings without signing in.
- **Standalone Root Prototype Files**: `FrontendJobPortal/jobhook-portal-interactive (1).jsx`, `FrontendJobPortal/jobhook-vanilla.html`, and root `FrontendJobPortal/package.json` are older standalone prototypes alongside the active app in `FrontendJobPortal/job-portal/`.
- **Bundle Size Optimization**: Frontend Vite production bundle is ~1.4 MB (`index.js`); introducing React `lazy()` route-based code splitting will reduce initial mobile load time.
