# ApplyTrack - Smart Job & Internship Application Tracker

## Local Project Location

The completed project is stored on the Windows Desktop at:

`C:\Users\hp\OneDrive\Desktop\ApplyTrack`

ApplyTrack is a full-stack MERN application for students and job seekers to manage job applications, interview schedules, status progress and application analytics.

## Problem Statement

Students commonly apply to many companies while tracking dates and interview details in spreadsheets or personal notes. ApplyTrack provides one authenticated workspace for application CRUD, search, filtering, interview tracking and dashboard analytics.

## Features

- Secure JWT cookie authentication with bcrypt password hashing
- User-specific application records
- Application creation, editing, details and confirmed deletion
- Search, status/job type/work mode filters, sorting and pagination
- Dashboard totals and real MongoDB status/monthly analytics
- Premium dashboard with deadline alerts, active pipeline and offer conversion
- Interview preparation center with upcoming/completed tabs
- Interview notes with visual save feedback
- Upcoming and completed interview views
- Interview date and notes updates
- Responsive SaaS-style React interface
- Centralized API validation and error handling
- Backend and frontend automated tests

## Technology Stack

### Frontend

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Recharts
- React Hook Form
- Axios
- Vitest and React Testing Library

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- cookie-parser
- Helmet
- Express Rate Limit
- Jest, Supertest and MongoDB Memory Server

## Architecture

```text
React SPA
  -> Axios service
  -> Express protected routes
  -> Controllers
  -> Mongoose models
  -> MongoDB
```

Authentication is stored in an HTTP-only cookie. Backend controllers always scope private application operations to `req.user._id`.

## Folder Structure

```text
applytrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── tests/
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Database Schema

### User

| Field | Type | Requirements |
|---|---|---|
| name | String | required |
| email | String | required, lowercase, unique |
| password | String | required, hashed, minimum 8 characters |
| createdAt | Date | automatic |
| updatedAt | Date | automatic |

### Application

| Field | Type | Requirements |
|---|---|---|
| userId | ObjectId | required, references User |
| companyName | String | required |
| jobRole | String | required |
| description | String | optional |
| jobType | Enum | Internship, Full-time, Part-time |
| location | String | optional |
| workMode | Enum | Remote, Hybrid, On-site |
| applicationDate | Date | defaults to current date |
| deadline | Date | optional |
| salary | String | optional |
| status | Enum | Applied, Shortlisted, Interview Scheduled, Selected, Rejected, Withdrawn |
| applicationUrl | String | optional |
| interviewDate | Date | optional |
| interviewNotes | String | optional |
| notes | String | optional |

Indexes include `userId`, `status`, `applicationDate`, and a compound `userId + applicationDate` index.

## REST API

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Clear auth cookie |
| GET | `/api/auth/me` | Get current user |

### Applications

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/applications` | Create application |
| GET | `/api/applications` | Search, filter, sort and paginate applications |
| GET | `/api/applications/:id` | Get one owned application |
| PUT | `/api/applications/:id` | Update one owned application |
| DELETE | `/api/applications/:id` | Delete one owned application |

Application query parameters include `search`, `status`, `jobType`, `workMode`, `sort`, `page`, and `limit`.

### Dashboard

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/dashboard/stats` | Status and summary totals |
| GET | `/api/dashboard/monthly-activity` | Twelve-month application aggregation |
| GET | `/api/dashboard/recent-applications` | Five most recent applications |

### Interviews

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/interviews` | List upcoming and completed interviews |
| PUT | `/api/interviews/:id` | Update interview details or notes |

## Installation

```powershell
git clone <your-repository-url>
cd applytrack
cd client
npm install
cd ..\server
npm install
```

MongoDB must be running locally or a MongoDB Atlas connection string must be supplied.

## Environment Variables

Copy `server/.env.example` to `server/.env`:

```text
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27018/applytrack
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Copy `client/.env.example` to `client/.env`:

```text
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files.

## Running the Application

Terminal 1 - start local MongoDB:

```powershell
cd server
npm run dev:db
```

Terminal 2 - start the backend:

```powershell
cd server
npm run dev
```

Terminal 3 - start the frontend:

```powershell
cd client
npm run dev
```

Open `http://localhost:5173`.

## Running Tests

Backend:

```powershell
cd server
npm test
```

Frontend:

```powershell
cd client
npm test
npm run build
npm run lint
npm run test:e2e
```

## Verified Test Results

At implementation time:

- Backend Jest/Supertest suite: 11 tests passed across authentication, application CRUD/authorization, dashboard and interviews.
- Frontend Vitest suite: 4 tests passed across authentication and application form validation.
- React production build: passed.
- Frontend lint: passed with one non-blocking loading-effect warning.

Run the commands above to verify in your own environment.

## Screenshots

Actual running screenshots should be placed in `client/screenshots/`:

- `landing-page.png`
- `login-page.png`
- `dashboard.png`
- `applications.png`
- `application-details.png`
- `interviews.png`
- `analytics.png`

Verified screenshot captured:

![ApplyTrack landing page](client/screenshots/landing-page.png)

Premium dashboard and interview center screenshots are available in `client/screenshots/`.

Capture screenshots only after MongoDB and both servers are running.

## Future Improvements

- Email verification and password reset
- Resume/document attachments
- Push or email interview reminders
- Advanced application tags and timeline history
- CSV export
- Team or mentor sharing
- Playwright end-to-end CI workflow

## Known Limitations

- MongoDB must be available locally or via Atlas.
- Playwright end-to-end tests are not yet included in the automated suite.
- Profile editing is display-only in the current implementation.
- Interview and dashboard APIs require a running database-backed server.

## AI-Assisted Development with Code0

No Code0 development activity is claimed unless it was directly evidenced in the development session.

Suggested evidence record for each activity:

| Activity | Task given to Code0 | Code0 result | Independent check | Improvement or issue found | Outcome |
|---|---|---|---|---|---|
| Architecture | Review MERN structure and plan phases | Record generated plan | Verify folders and data flow | Fill in actual result | Not executed automatically |
| React components | Generate/review application UI | Record generated component advice | Build and test components | Fill in actual issue/fix | Not executed automatically |
| Express APIs | Generate/review REST routes | Record generated implementation | Run Supertest suites | Fill in actual issue/fix | Not executed automatically |
| Debugging | Analyze database/API failures | Record root-cause result | Reproduce and rerun tests | Fill in actual issue/fix | Not executed automatically |
| Testing | Generate/review tests | Record test suggestions | Run Jest and Vitest | Fill in actual issue/fix | Not executed automatically |

This table is intentionally not presented as evidence that Code0 completed activities. Add verified observations only after using the extension.
