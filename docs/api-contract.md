# API Contract

## Base URL

Local backend URL:

```txt
http://localhost:3001
```

All API responses are JSON unless the endpoint returns `204 No Content`.

## Authentication

Protected routes require a JWT access token:

```http
Authorization: Bearer <accessToken>
```

Development admin account seeded by `database/seeds/seed_dev.sql`:

```txt
email: admin@example.com
password: Password123!
role: admin
```

Roles currently used by the API:

- `user`: regular authenticated user
- `company`: company account allowed to manage its own offers
- `admin`: administrator allowed to access ingestion and statistics

## Health

### GET `/health`

Public endpoint used by Docker Compose healthchecks.

Response:

```json
{
  "status": "ok",
  "service": "job-aggregator-backend"
}
```

## Auth Routes

### POST `/api/auth/register`

Creates a regular `user` account.

Body:

```json
{
  "email": "user@example.com",
  "password": "Password123!",
  "firstName": "Jane",
  "lastName": "Doe"
}
```

`firstName` and `lastName` are optional profile fields. When provided, they are stored on the user account and returned by authentication responses.

Success `201`:

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "Jane",
    "lastName": "Doe",
    "birthDate": null,
    "role": "user",
    "createdAt": "2026-05-20T00:00:00.000Z"
  },
  "accessToken": "jwt",
  "refreshToken": "jwt"
}
```

### POST `/api/auth/login`

Authenticates an existing user.

Body:

```json
{
  "email": "admin@example.com",
  "password": "Password123!"
}
```

Success `200` returns the same shape as register.

### GET `/api/auth/me`

Returns the authenticated user profile.

Required role:

- any authenticated user

Success `200`:

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "Jane",
    "lastName": "Doe",
    "birthDate": "1998-03-14",
    "role": "user",
    "createdAt": "2026-05-20T00:00:00.000Z"
  }
}
```

### PATCH `/api/auth/me`

Updates the authenticated user profile.

Body:

```json
{
  "email": "user@example.com",
  "firstName": "Jane",
  "lastName": "Doe",
  "birthDate": "1998-03-14"
}
```

Success `200` returns the updated user profile.

### PATCH `/api/auth/password`

Updates the authenticated user's password.

Body:

```json
{
  "currentPassword": "Password123!",
  "newPassword": "NewPassword123!"
}
```

Success:

```txt
204 No Content
```

### DELETE `/api/auth/me`

Deletes the authenticated user's account after password confirmation.

Body:

```json
{
  "password": "Password123!"
}
```

Success:

```txt
204 No Content
```

### POST `/api/auth/refresh`

Generates a new access token and refresh token.

Body:

```json
{
  "refreshToken": "jwt"
}
```

### POST `/api/auth/logout`

Clears the stored refresh token hash.

Body:

```json
{
  "refreshToken": "jwt"
}
```

Success:

```txt
204 No Content
```

## Offer Routes

### GET `/api/offers`

Public route returning paginated offers.

Query parameters:

- `page`: page number, default `1`
- `limit`: page size, default `20`, max `100`
- `search`: text search on title or company
- `location`: location filter
- `contractType`: exact contract type
- `salaryMin`: minimum expected salary
- `salaryMax`: maximum expected salary

Example:

```http
GET /api/offers?search=react&location=Paris&limit=20
```

Success `200`:

```json
{
  "data": [
    {
      "id": "uuid",
      "externalId": "welovedevs-id",
      "title": "React Developer",
      "company": "Acme",
      "location": "Paris",
      "contractType": "CDI",
      "salaryMin": 45000,
      "salaryMax": 60000,
      "source": "welovedevs",
      "url": "https://example.com",
      "description": "Offer description",
      "skills": ["React", "Node.js"],
      "remote": "partial",
      "requiredExperience": 2,
      "createdAt": "2026-05-20T00:00:00.000Z",
      "updatedAt": "2026-05-20T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1381,
    "totalPages": 70
  }
}
```

### GET `/api/offers/:id`

Public route returning one offer by UUID.

Success `200`:

```json
{
  "data": {
    "id": "uuid",
    "title": "React Developer"
  }
}
```

Errors:

- `400` when `id` is not a valid UUID
- `404` when the offer does not exist

### GET `/api/offers/:id/recommendations`

Authenticated route returning similar offers.

Required role:

- any authenticated user

Success `200`:

```json
{
  "data": [
    {
      "offer": {
        "id": "uuid",
        "sourceId": "welovedevs-id",
        "title": "Frontend React Engineer"
      },
      "score": 0.87
    }
  ]
}
```

## Admin Routes

### GET `/api/stats`

Admin-only route returning analytics computed from stored offers.

Required role:

- `admin`

Success `200`:

```json
{
  "data": {
    "totalOffers": 1381,
    "topSkills": [],
    "topLocations": [],
    "topCompanies": [],
    "contractTypeDistribution": {},
    "remoteDistribution": {},
    "salaryStats": null,
    "experienceDistribution": {}
  }
}
```

### POST `/api/ingest/welovedevs`

Admin-only route that collects offers from the WeLoveDevs API, normalizes them, and upserts them into PostgreSQL.

Required role:

- `admin`

Required environment variable:

```txt
WELOVEDEVS_API_KEY
```

Success `200`:

```json
{
  "source": "welovedevs",
  "collected": 1381,
  "saved": 1381,
  "failed": 0,
  "errors": []
}
```

## Company Routes

All company routes require an access token.

Allowed roles:

- `company`
- `admin`

### POST `/api/company/offers`

Creates an offer owned by the authenticated company user.

Body:

```json
{
  "title": "Dev React Senior",
  "company": "Starstup",
  "location": "Paris, France",
  "contractType": "permanent",
  "salaryMin": 55000,
  "salaryMax": 70000,
  "description": "On cherche un dev React senior.",
  "skills": ["React", "TypeScript"],
  "remote": "partial",
  "requiredExperience": 3
}
```

Success `201`:

```json
{
  "data": {
    "id": "uuid",
    "title": "Dev React Senior",
    "source": "company"
  }
}
```

### GET `/api/company/offers`

Returns offers created by the authenticated company user.

Success `200`:

```json
{
  "data": []
}
```

### PUT `/api/company/offers/:id`

Updates an offer owned by the authenticated company user.

Success `200`:

```json
{
  "data": {
    "id": "uuid",
    "title": "Updated title"
  }
}
```

Errors:

- `403` when the offer belongs to another user
- `404` when the offer does not exist

### DELETE `/api/company/offers/:id`

Deletes an offer owned by the authenticated company user.

Success:

```txt
204 No Content
```

## Common Errors

```json
{
  "error": "Message"
}
```

Common status codes:

- `400`: invalid input
- `401`: missing or invalid access token
- `403`: authenticated but forbidden for the current role
- `404`: resource not found
- `409`: duplicated email
- `429`: rate limit exceeded
- `500`: unexpected server error

## Admin Routes

### GET `/api/admin/users`

Admin-only route returning all registered users.

Required role:

- `admin`

Success `200`:

```json
{
  "data": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "Jane",
      "lastName": "Doe",
      "role": "user",
      "createdAt": "2026-05-20T00:00:00.000Z"
    }
  ]
}
```

### PATCH `/api/admin/users/:id/role`

Admin-only route to update a user's role.

Required role:

- `admin`

Body:

```json
{
  "role": "company"
}
```

Success `200`:

```json
{
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "company"
  }
}
```

Errors:

- `400` when the role is invalid
- `404` when the user does not exist

## Local Test Commands

Use these to test in local:

Login with the seeded admin account:

```bash
curl -i -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Password123!"}'
```

Call an admin route:

```bash
curl -i http://localhost:3001/api/stats \
  -H "Authorization: Bearer <accessToken>"
```

Call company offer creation:

```bash
curl -i -X POST http://localhost:3001/api/company/offers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <accessToken>" \
  -d '{
    "title": "Dev React Senior",
    "company": "Starstup",
    "location": "Paris, France",
    "contractType": "permanent",
    "salaryMin": 55000,
    "description": "On cherche un dev React senior."
  }'
```

## Admin Setup Workflow

Complete workflow to create an admin account from scratch and trigger the first ingestion:

```bash
# 1. Register a normal account
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Password123!"}'

# 2. Promote to admin directly in the database
docker compose exec database psql -U git_hired -d git_hired -c \
  "UPDATE users SET role_id = (SELECT id FROM roles WHERE name = 'admin') WHERE email = 'admin@example.com';"

# 3. Login to get an access token
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Password123!"}'

# 4. Activate offer ingestion using the access token
curl -X POST http://localhost:3001/api/ingest/welovedevs \
  -H "Authorization: Bearer <accessToken>"
```
