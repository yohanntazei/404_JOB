# Security

## Why

404Job handles user accounts, authentication tokens, external job data, and administration actions.
The security strategy focuses on protecting sensitive routes, limiting abusive requests, preventing common injection issues, and keeping secrets outside of the source code.

The current implementation addresses the project security requirements through backend controls, database constraints, Docker-based configuration, and CI checks.

## Threats Considered

- leaked secrets or hardcoded credentials
- password disclosure
- stolen or misused tokens
- unauthorized access to admin or company routes
- brute-force attacks against authentication endpoints
- SQL injection through user-controlled inputs
- invalid request payloads reaching business logic
- overly detailed server errors leaking internal details

## How

### Secret Management

Runtime configuration is provided through environment variables.
The repository only tracks `devops/.env.example`, which documents expected variable names and development placeholders.
Real `.env` files are ignored by Git.

Important variables include:

- `JWT_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `BCRYPT_SALT_ROUNDS`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `WELOVEDEVS_API_KEY`

In production mode, the backend fails early if required variables are missing.

### Authentication Flow

Authentication is implemented in the backend and exposed through the auth routes.

Current flow:

- users register or log in with email and password
- passwords are hashed with `bcryptjs`
- the backend issues JWT access and refresh tokens
- refresh tokens are hashed before being stored in the database
- logout clears the stored refresh token hash

Access tokens and refresh tokens are typed separately.
Routes that expect access tokens reject refresh tokens.

### Authorization And Route Protection

Protected routes use backend middleware instead of frontend-only checks.

Current controls:

- `authenticate` verifies bearer access tokens
- `requireRole` enforces role-based access control
- admin-only actions are protected server-side
- WeLoveDevs ingestion is restricted to admin users
- admin statistics are restricted to admin users
- company offer management routes are restricted to company and admin users
- offer recommendations require an authenticated user

The current role model includes:

- `user`
- `company`
- `admin`

### Brute-force Mitigation

The backend uses `express-rate-limit`.

Current limits:

- global API limiter for general traffic
- stricter auth limiter for authentication routes

The auth limiter helps reduce repeated login, register, refresh, and logout attempts.

### Injection Protection

Database access uses parameterized SQL queries through the PostgreSQL client.
User-controlled values are passed separately from SQL strings with placeholders such as `$1`, `$2`, and `$3`.

Examples include:

- user creation and lookup
- role lookup
- offer search and filtering
- offer upsert from normalized external data
- company-owned offer creation, update, and deletion

This reduces SQL injection risk by preventing user input from being directly concatenated into executable SQL.

### Centralized Validation

Input validation is handled before requests reach controllers.

Current validation covers:

- email format
- password presence and minimum length
- refresh token presence
- numeric offer query parameters
- maximum offer pagination limit
- UUID route parameters
- protected offer and company route parameters

This keeps invalid input away from business logic and database queries.

### Error Handling

The backend uses centralized error middleware.
Client errors return explicit messages, while server errors are normalized to `Internal server error`.

This avoids exposing stack traces or internal implementation details in API responses.

### Data Handling

The database stores password hashes and refresh token hashes instead of plain secrets.
PostgreSQL data is persisted through the `db_data` Docker volume.

For local development, services communicate over the Docker network.
For a production deployment, HTTPS termination and stronger secret management would be required.

## What

Security measures currently implemented:

- environment-based configuration
- `.env` ignored by Git
- password hashing with `bcryptjs`
- hashed refresh token storage
- JWT access and refresh tokens with expiration settings
- token type verification
- server-side role checks
- admin-only ingestion route
- admin-only statistics route
- company and admin offer management routes
- authenticated offer recommendation route
- global and auth-specific rate limiting
- request size limit through Express JSON configuration
- Helmet security headers
- parameterized SQL queries
- centralized request validation
- centralized error handling

## Trade-off

The current security approach favors practical protection for a student full stack project without adding infrastructure that the team cannot operate reliably yet.

Benefits:

- clear and testable backend security controls
- no hardcoded production secrets
- role-based route protection enforced server-side
- SQL injection risk reduced through parameterized queries
- brute-force risk reduced through rate limiting

Limits:

- no HTTPS termination is configured locally
- no external secret manager is integrated yet
- refresh tokens are returned in API responses instead of secure HTTP-only cookies
- no audit log is implemented yet
- no production monitoring or alerting is implemented yet

## Evidence

- environment contract: `devops/.env.example`
- ignored local secrets: `.gitignore`
- backend configuration: `backend/src/config/env.js`
- middleware stack: `backend/src/app.js`
- authentication controller: `backend/src/controllers/auth.controller.js`
- token service: `backend/src/services/token.service.js`
- auth middleware: `backend/src/middlewares/auth.middleware.js`
- role middleware: `backend/src/middlewares/roles.middleware.js`
- rate limiting: `backend/src/middlewares/rateLimit.middleware.js`
- validation middleware: `backend/src/middlewares/validation.middleware.js`
- error middleware: `backend/src/middlewares/error.middleware.js`
- SQL models: `backend/src/models/User.model.js`, `backend/src/models/Offer.model.js`
- protected routes: `backend/src/routes/ingest.routes.js`, `backend/src/routes/stats.routes.js`, `backend/src/routes/company.routes.js`, `backend/src/routes/offers.routes.js`
- role, auth, ingestion, and stats tests: `backend/tests/auth.test.js`, `backend/tests/roles.test.js`, `backend/tests/ingest.test.js`, `backend/tests/stats-route.test.js`
