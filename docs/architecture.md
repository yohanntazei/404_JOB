# Architecture

## Why

The project needs a local setup that is easy for the whole team to run, understand, and extend.
The chosen architecture separates the application into three services:

- `frontend` for the user interface
- `backend` for the API, authentication, ingestion, and business logic
- `database` for persistent storage

This service split matches the project requirements and gives each part of the team a clear workspace without forcing application code into a single container.

## How

The local stack is orchestrated with Docker Compose through `docker-compose.yml`.

Current infrastructure choices:

- one Compose file to start the full stack locally
- one dedicated bridge network, `app_network`, for service-to-service communication
- one persistent Docker volume, `db_data`, for database storage
- environment-based configuration through `devops/.env.example`
- one GitHub Actions workflow for repository and Compose validation in `.github/workflows/ci.yml`

Service communication is expected to follow Docker service naming:

- frontend reaches backend through the backend container or exposed port
- backend reaches the database through `DB_HOST=database`

This setup keeps local onboarding simple:

```bash
docker compose up --build
```

## Trade-off

This architecture favors clarity and fast onboarding over production-grade complexity.

Benefits:

- simple for a student team to run and debug locally
- aligns with the subject requirement of three services
- keeps infrastructure decisions understandable for the final presentation

Limits:

- no reverse proxy yet
- no dedicated production configuration yet
- no orchestration beyond Docker Compose
- no monitoring or secret manager integrated yet

## Rejected Alternative

One alternative was to place the whole project in a single application container with only a separate database container.
That approach would reduce initial setup effort, but it would blur responsibility boundaries between frontend and backend and make the project less representative of a real multi-service platform.

## Evidence

- Compose orchestration: `docker-compose.yml`
- Environment contract: `devops/.env.example`
- CI workflow: `.github/workflows/ci.yml`
