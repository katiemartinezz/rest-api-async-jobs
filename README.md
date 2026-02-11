# Backend REST API + Asynch jobs

## Description

> A backend service that processes **_asynchronous_** jobs using a Redis-backed queue, with **_JWT authentication_**, **_PostgreSQL persistence_**, retry logic, and exposes **_job status_** via a REST API.

This project demonstrates handling background jobs in a Node.js environment using **_BullMQ_**, **\*PostgreSQL**, and **\*Express**.

## Features

- User signup/login (JWT)
- Submit a job (POST)
- Job stored in Postgres
- Job queued in Redis
- Worker processes job
- Job status endpoint (GET)

## API Endpoints

### Users

- `POST /users` — Sign up a new user

### Sessions

- `POST /sessions` — Login (returns access & refresh tokens)
- `POST /sessions/token` — Refresh access token

### Jobs

- `GET /jobs` — Get all jobs for the authenticated user
- `GET /jobs/:id` — Get a single job by ID
- `POST /jobs/upload` — Upload a job file (PDF)

## How To test endpoints

- Use `request-example.rest` file.
- Install VS Code extenstion **_REST Client_**
  > **_REST Client_**: "REST Client allows you to send HTTP request and view the response in Visual Studio Code directly."

## Implementation Breakdown

### Users

- Client sends `name`, `username`, and `password`
- Checks database for uniqueness
- Password is hashed with `bcrypt`
- User row is created in `users` table
- Returns JSON payload: `{ id, username }`

### Sessions

- Client sends `username` and `password`
- Validates credentials against database
- Creates **_access_** and **_refresh tokens_** using `jwt`
- Refresh token is hashed and stored in database
- Returns JSON payload: `{ accessToken, refreshToken }`
- Refreshing tokens:
  - Client sends a refresh token
  - Token is verified and checked against database
  - Returns a new access token

### Jobs

- #### Get all jobs:
  - Requires JWT in request header
  - Queries database for all jobs by user
  - Returns array of job objects
- #### Get job by ID:
  - Requires JWT
  - Queries database for job by `id` and `user_id`
  - Returns job info
- #### Upload job:
  - Requires JWT
  - `multer` middleware handles file upload
  - File is validated (PDF only, size limits optional)
  - Inserts row in `jobs` table with file path
  - Enqueues job in BullMQ queue with metadata
  - Worker processes job asynchronously and updates job status/result
  - Returns JSON payload: { jobId }

## Get Started

### Install Dependecies

```bash
git clone <repo-url>
cd async-jobs-rest
npm install
```

### Setup Environment

Create a .env file with the following variables:

```ini

PORT=8000

# database
POSTGRES_HOST=
POSTGRES_PORT=
POSTGRES_USER=
POSTGRES_DATABASE=
POSTGRES_PASSWORD=

# jsonwebtoken
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=

# redis
REDIS_HOST=
REDIS_PORT=

```

### Run the Server (Dev Mode)

```bash
npm run dev
```

##

##### Note:

<small>The purpose of this project is to demonstrate async jobs, queues, database persistence, and JWT auth. No real heavy-duty job was performed by workers, but rather simulated. File path is stored in DB; production-ready systems should store files in cloud storage and store URLs. Further improvements would include implementing pdf-processing jobs such as text extraction, logging out of session, token expiration, etc.</small>
