# ApplyTrack

**Smart Job & Internship Application Tracker**

ApplyTrack is a full-stack MERN application that helps students and job seekers organize applications, interview schedules, deadlines, notes, and job-search analytics in one workspace.

> **Project folder:** `C:\Users\hp\OneDrive\Desktop\ApplyTrack`
> **Local demo:** [http://localhost:5173](http://localhost:5173) (available only while the local services are running)
> **Public repository:** [github.com/abhilipsasabat/ApplyTrack](https://github.com/abhilipsasabat/ApplyTrack) (created; source push awaits GitHub authentication on the development computer)
> **Hosted demo:** Not deployed. The local demo URL only works while the development services are running on the developer's computer.

## Screenshots

Screenshots below were captured from the running application.

### Dashboard

![ApplyTrack dashboard](client/screenshots/dashboard-premium.png)

### Interview Center

![ApplyTrack Interview Center](client/screenshots/interviews-premium.png)

### Application list

![ApplyTrack applications](client/screenshots/applications.png)

### Landing page

![ApplyTrack landing page](client/screenshots/landing-page.png)

## Features

- **Authentication:** registration, login, logout, hashed passwords, and JWT in an HTTP-only cookie.
- **Personal application tracker:** create, view, edit, and delete application records.
- **Search and organization:** server-side company/role search, status/job type/work mode filters, sorting, and pagination.
- **Dashboard:** live MongoDB-backed application counts, status chart, monthly activity, recent applications, upcoming interview highlight, deadline indicators, and offer conversion metric.
- **Interview Center:** upcoming and completed interviews, scheduled date/time, and editable interview preparation notes.
- **Analytics:** status distribution and monthly application chart.
- **Responsive interface:** landing, authentication, dashboard, application, interview, analytics, profile, and not-found pages.
- **Validation and access control:** validated form/API data and per-user authorization for application records.

## Technologies

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, Recharts, React Hook Form, Axios |
| Backend | Node.js, Express, Mongoose, MongoDB, JWT, bcryptjs, express-validator |
| Security | HTTP-only cookies, Helmet, CORS, authentication rate limiting |
| Tests | Jest, Supertest, MongoDB Memory Server, Vitest, React Testing Library, Playwright |

## Architecture

```text
React pages/components
        │
        ▼
Axios API services ── HTTP-only auth cookie
        │
        ▼
Express routes → validation/auth middleware → controllers
        │
        ▼
Mongoose models → MongoDB
```

Private API endpoints authenticate the user, and application queries are scoped to that user. The backend is organized into routes, controllers, models, middleware, validators, and database configuration.

## Project structure

```text
ApplyTrack/
├── client/
│   ├── public/
│   ├── screenshots/
│   ├── src/
│   │   ├── components/     # Shared interface elements and forms
│   │   ├── context/        # Authentication provider
│   │   ├── hooks/          # Shared React hooks
│   │   ├── layouts/        # Authenticated application shell
│   │   ├── pages/          # Route-level screens
│   │   ├── services/       # Axios API service functions
│   │   └── tests/          # Vitest and Testing Library tests
│   ├── tests/e2e/          # Playwright user journey
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Request/business logic
│   ├── middleware/         # Auth, request validation, errors
│   ├── models/             # User and Application schemas
│   ├── routes/             # REST endpoint definitions
│   ├── scripts/            # Local development database
│   ├── tests/              # Jest/Supertest tests
│   ├── validators/
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json            # Root development/test/build commands
└── README.md
```

## Setup

Requirements: Node.js 20+ and npm. The local development database script uses MongoDB Memory Server and may download a MongoDB binary on its first run.

From PowerShell:

```powershell
cd "$HOME\OneDrive\Desktop\ApplyTrack"
npm install
npm --prefix server install
npm --prefix client install
```

Create local environment files from the examples:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

The provided server example is configured for the local memory database on port `27018`. Set a private, long random `JWT_SECRET` in `server\.env` before using the app beyond local development. `.env` files are ignored by Git and must not be committed.

## Run the application

Start the local MongoDB process, API, and frontend together:

```powershell
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API health endpoint is [http://localhost:5000/api/health](http://localhost:5000/api/health).

The local MongoDB Memory Server is for development/testing and is **ephemeral**: its data is not a durable production database and can be lost when stopped. For persistent use, configure `MONGODB_URI` to a MongoDB deployment you manage. In production, also configure the correct frontend origin and secure cookie settings.

## Tests and build

Run unit/API tests:

```powershell
npm test
```

Run the browser workflow while the local services are running:

```powershell
npm run e2e
```

Build the frontend:

```powershell
npm run build
```

Individual checks are also available as `npm --prefix server test`, `npm --prefix client test`, `npm --prefix client run lint`, and `npm --prefix client run test:e2e`.

## Verification record

The following checks were executed during development:

- Backend: **11 tests passed** (Jest/Supertest).
- Frontend: **4 tests passed** (Vitest/React Testing Library).
- Browser workflow: **1 Playwright test passed**, covering registration, creating/searching an application, logout, and login.
- Frontend production build: **passed**.
- Frontend lint: **passed**.

These are local development results, not a claim that a hosted service or GitHub Actions workflow has run.

## REST API overview

All endpoints are prefixed with `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/auth/register` | Register a user |
| `POST` | `/auth/login` | Start a session |
| `POST` | `/auth/logout` | Clear the session cookie |
| `GET` | `/auth/me` | Get the current user |
| `GET`, `POST` | `/applications` | Search/list or create applications |
| `GET`, `PUT`, `DELETE` | `/applications/:id` | Read, update, or delete an owned application |
| `GET` | `/dashboard/stats` | Application summary statistics |
| `GET` | `/dashboard/monthly-activity` | Monthly application counts |
| `GET` | `/dashboard/recent-applications` | Recent applications |
| `GET` | `/interviews` | Upcoming and completed interviews |
| `PUT` | `/interviews/:id` | Update interview details/notes |

## AI-assisted development experience and Code0 disclosure

**Transparency:** Code0 usage is required by the assessment, but Code0-generated suggestions or review results have not yet been captured for this project. The implementation and verification below were completed in a Copilot coding session and must not be misrepresented as Code0 work. The five rows identify the concrete Code0 activities to perform and document; fill in the prompt, actual response, independent review, and outcome after using the extension.

| Specific Code0 task to perform | Prompt to give Code0 | Independent verification to record | Actual Code0 suggestion and outcome |
|---|---|---|---|
| Review the project architecture | “Inspect this MERN project and explain the client/server architecture, request flow, and main risks. Do not change files.” | Compare its explanation with the actual routes, services, controllers, models, and environment setup. | Not yet run; record evidence after the Code0 session. |
| Review React authentication and UX | “Review registration, login, protected routes, and error/loading states. Identify concrete problems and suggest focused fixes.” | Exercise registration/login/logout in the browser and run frontend tests. | Not yet run; record evidence after the Code0 session. |
| Review Express/MongoDB APIs | “Review authentication and application API validation, ownership checks, and MongoDB persistence. Identify edge cases.” | Run backend tests and verify ownership, invalid input, and database behavior. | Not yet run; record evidence after the Code0 session. |
| Debug a real integration issue | “Trace a reproducible frontend-to-API-to-MongoDB failure from the logs and propose the smallest root-cause fix.” | Reproduce before the fix, apply/review the change, then rerun the browser journey and tests. | Not yet run; record evidence after the Code0 session. |
| Generate/review test coverage | “Suggest missing focused tests for the auth and application workflows; explain what each test proves.” | Inspect test quality and execute the backend, frontend, and Playwright suites. | Not yet run; record evidence after the Code0 session. |

For each activity, preserve the Code0 prompt and actual response, state what you independently checked, note any issue found or improvement made, and report the final result. Do not claim completion until the extension has actually been used and the activity is verified.

## Repository and demonstration links

- **Public GitHub repository:** [https://github.com/abhilipsasabat/ApplyTrack](https://github.com/abhilipsasabat/ApplyTrack) (repository created; source push is pending Git authentication)
- **Hosted demonstration:** Not deployed; the localhost URL works only on the development computer while services are running.
- **Local demonstration:** [http://localhost:5173](http://localhost:5173)
- **Screenshots:** available in [`client/screenshots`](client/screenshots/).

The empty repository is public; the local source has not yet been pushed because GitHub rejected the saved command-line credential. A hosted demo is a separate deployment and is not available yet.

## Current limitations and next steps

- The local MongoDB Memory Server is ephemeral; configure a durable MongoDB deployment for persistent or hosted use.
- Profile settings currently display account information; profile editing is not implemented.
- The app has not been deployed to a public hosting provider.
- Code0-specific development activities still need to be performed and evidenced before they can be claimed in an interview.
