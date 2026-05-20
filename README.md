# 404Job

404Job is a full stack job aggregator platform built around three core goals:

- collect and normalize job offers from external sources
- help users explore opportunities through a dedicated frontend and dashboard
- provide a real project setup with backend API, database persistence, containerization, CI, and technical documentation

The repository is organized as a multi-service application with a React frontend, a Node.js and Express backend, and a PostgreSQL database.

## Stack

- `frontend`: React, Vite
- `frontend routing`: React Router
- `frontend metadata`: React Helmet Async
- `backend`: Node.js, Express
- `database`: PostgreSQL
- `containerization`: Docker, Docker Compose
- `CI`: GitHub Actions with `self-hosted` runners

## Repository Structure

- `frontend/`: user interface
- `backend/`: REST API, authentication, ingestion, business logic
- `database/`: Docker database image, migrations, seeds
- `devops/`: environment contract and infrastructure support files
- `.github/workflows/`: CI workflow definitions
- `docs/`: technical and project documentation

## Local Setup

### Prerequisites

- Docker
- Docker Compose

### Environment

The expected environment variables are documented in:

- `devops/.env.example`

Create a local `.env` file at the repository root and adapt the values if needed.

### Run The Full Stack

```bash
docker compose up --build
```

Default ports:

- frontend: `3000`
- backend: `3001`
- database: `5432`

## Services

### Frontend

The frontend is a React and Vite application served inside the `frontend` container.
Current frontend capabilities include:

- client-side routing with React Router
- lazy-loaded pages for faster initial rendering
- shared theme and authentication contexts
- home, search, dashboard, offer detail, admin, company, blog, login, register, and profile views
- reusable components organized by feature area
- page metadata support through React Helmet Async

### Backend

The backend exposes the API and the authentication layer.
Current backend capabilities include:

- authentication with access and refresh tokens
- role-based access control
- offer search and detail routes
- offer recommendations
- admin statistics
- WeLoveDevs ingestion trigger
- company offer management routes

It also provides a health endpoint used by Docker Compose healthchecks:

- `GET /health`

### Database

The database uses PostgreSQL and persists data through the Docker volume `db_data`.
Initialization is based on:

- `database/migrations/001_init.sql`
- `database/migrations/002_add_offer_rich_fields.sql`
- `database/migrations/003_add_offer_created_by.sql`
- `database/seeds/seed_dev.sql`

## CI

The project CI is defined in:

- `.github/workflows/ci.yml`

The pipeline currently checks:

- repository structure
- frontend dependency installation, lint, and build
- backend dependency installation, lint, and tests
- Docker Compose configuration

The subject requires `self-hosted` GitHub Actions runners, so the workflow is configured accordingly.
All CI jobs are expected to pass before merging changes into `main`.

## Documentation

Current technical documentation:

- `docs/architecture.md`
- `docs/ci.md`
- `docs/db-schema.md`
- `docs/security.md`
- `docs/api-contract.md`
- `docs/ai-choices.md`

## Current Status

The repository already includes:

- a multi-service Docker setup
- a structured React frontend with routing, shared contexts, and feature pages
- a backend authentication flow with JWT access and refresh tokens
- role-based access control
- WeLoveDevs ingestion support
- offer recommendations and admin statistics
- company offer management
- a documented relational database schema
- a CI workflow aligned with the project requirements
