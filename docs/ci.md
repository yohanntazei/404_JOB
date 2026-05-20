# CI Choices

## Why

The project requires an automated CI pipeline that checks repository quality on every pull request and every push to `main`.
The CI pipeline is meant to catch broken structure, missing dependencies, invalid Docker configuration, and failing quality checks before changes are merged.

This also supports the final presentation by providing visible engineering evidence in the repository.
At the current project stage, all CI jobs are expected to pass before merging changes.

## How

The CI workflow is defined in `.github/workflows/ci.yml` and uses GitHub Actions.

The pipeline currently runs on:

- `pull_request`
- `push` to `main`

All jobs use `runs-on: self-hosted` to match the updated project requirement.

### Current jobs

`repository-check`

- validates the main repository structure
- checks the presence of required files and directories

`frontend-check`

- validates `frontend/package.json`
- installs frontend dependencies
- runs frontend lint if the script exists
- runs frontend build if the script exists

`backend-check`

- validates `backend/package.json`
- installs backend dependencies
- runs backend lint if the script exists
- runs backend tests if the script exists

`compose-check`

- prepares a local `.env` file from `devops/.env.example`
- validates `docker-compose.yml` through Docker Compose
- supports both the Docker Compose v2 plugin (`docker compose`) and the legacy binary (`docker-compose`) depending on the self-hosted runner setup
- falls back to a Dockerized Compose image when Docker is available but Compose is not installed on the runner

### Quality strategy

The current workflow is intentionally progressive:

- infrastructure and repository checks run early
- frontend and backend checks validate install, lint/build, and test behavior
- Docker Compose validation confirms that the full stack definition stays coherent

This makes the CI a practical quality gate for the repository.

## Trade-off

This CI setup favors clarity and incremental enforcement over a fully optimized pipeline.

Benefits:

- easy to understand for the team and the jury
- directly aligned with the project requirements
- catches both structural issues and real application quality issues
- keeps frontend, backend, and infrastructure checks separated

Limits:

- execution depends on self-hosted runner availability in the GitHub organization
- Docker Compose availability depends on the self-hosted runner setup
- no caching strategy is configured yet
- no deployment stage is configured
- the workflow validates the stack definition but does not deploy the application

## Rejected Alternative

One alternative was to keep a minimal CI limited to repository structure checks until the end of implementation.
That approach would reduce short-term failures, but it would also reduce the value of CI and delay the detection of real frontend and backend issues.

## Evidence

- workflow file: `.github/workflows/ci.yml`
- environment contract used by Compose validation: `devops/.env.example`
- full stack definition: `docker-compose.yml`
