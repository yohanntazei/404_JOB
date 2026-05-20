# Architecture

## Why

The project architecture was designed to satisfy two constraints at the same time:

- provide a local platform that the whole team can start and work on quickly
- keep a structure close to a real deployable full stack application

The chosen split is based on three services:

- `frontend` for the user interface
- `backend` for the REST API, authentication, ingestion, and business logic
- `database` for persistent relational storage

This separation matches the project requirements, keeps responsibilities clear between team members, and avoids coupling the UI, API, and persistence layers into a single runtime.

## How

The platform is orchestrated locally with Docker Compose through `docker-compose.yml`.

### Service layout

`frontend`

- runs the React and Vite application
- exposes port `3000`
- depends on the backend service
- uses React Router for client-side navigation
- uses shared theme and authentication providers
- lazy-loads page-level views

`backend`

- runs the Node.js and Express API
- exposes port `3001`
- provides authentication, protected routes, offer APIs, admin statistics, company offer management, recommendations, and ingestion entrypoints
- communicates with PostgreSQL through `DB_HOST=database`

`database`

- runs PostgreSQL
- stores persistent data for users, roles, offers, enriched offer attributes, and offer ownership
- uses a dedicated Docker volume so data survives container restarts

### Runtime choices

The current stack uses:

- one Docker Compose file for local orchestration
- one dedicated bridge network, `app_network`, for service-to-service communication
- one persistent volume, `db_data`, for database durability
- environment-based configuration through `devops/.env.example`
- service healthchecks to make startup order more reliable

The backend currently exposes a `/health` endpoint used by Compose healthchecks.
The database health is checked with `pg_isready`.

### Security-aware infrastructure choices

Even at the architecture level, some choices were made to support security and maintainability:

- secrets are expected through environment variables rather than source code constants
- authentication is handled in the backend layer, not in the frontend
- role-based authorization is enforced server-side
- refresh tokens are stored as hashes in the database rather than as plain values
- admin and company capabilities are separated through backend role checks

### Local run experience

The intended local entrypoint is:

```bash
docker compose up --build
```

This keeps onboarding simple for the team and stays aligned with the subject requirement of starting the full platform with one command.

## Trade-off

This architecture favors clarity, team autonomy, and fast local setup over production-grade infrastructure complexity.

Benefits:

- simple to understand and present
- good separation between UI, API, and persistence
- easy for a four-person team to work on in parallel
- compatible with a future deployment-oriented setup

Limits:

- no reverse proxy yet
- no HTTPS termination layer yet
- no monitoring or observability stack yet
- no production-specific Compose override yet
- no external secret manager yet

## Rejected Alternative

One alternative was to run the whole application inside a single application container with only a separate database container.
That option would have reduced the initial setup effort, but it would also have mixed frontend and backend concerns, made ownership boundaries less clear, and reduced the credibility of the project as a real platform architecture.

## Evidence

- local orchestration: `docker-compose.yml`
- environment contract: `devops/.env.example`
- CI workflow: `.github/workflows/ci.yml`
- backend entrypoint and middleware stack: `backend/src/app.js`
- authentication and token flow: `backend/src/controllers/auth.controller.js`, `backend/src/services/token.service.js`
- frontend routing and providers: `frontend/src/App.jsx`
- database initialization and evolution: `database/migrations/001_init.sql`, `database/migrations/002_add_offer_rich_fields.sql`, `database/migrations/003_add_offer_created_by.sql`
