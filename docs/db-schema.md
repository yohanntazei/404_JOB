# Database Schema

## Why

The database must support the minimum project scope required by the subject:

- user accounts
- role-based access control
- job offer storage
- persistent storage across container restarts

The current schema is designed to keep the first version simple, relational, and aligned with the backend structure already present in the repository.

## How

The current database target is PostgreSQL.
The schema is initialized from SQL migrations in `database/migrations/`.
Development seed data is defined in `database/seeds/seed_dev.sql`.

### Main entities

`roles`

- `id`: integer primary key
- `name`: unique role name

Current intended values:

- `user`
- `company`
- `admin`

`users`

- `id`: UUID primary key
- `email`: unique user email
- `first_name`: optional user first name
- `last_name`: optional user last name
- `birth_date`: optional user birth date
- `password_hash`: hashed password storage
- `role_id`: foreign key to `roles.id`
- `refresh_token_hash`: optional hashed refresh token storage
- `created_at`: creation timestamp
- `updated_at`: update timestamp

`offers`

- `id`: UUID primary key
- `external_id`: unique external identifier when available
- `title`: offer title
- `company`: company name
- `location`: location label
- `contract_type`: contract type
- `salary_min`: minimum salary when available
- `salary_max`: maximum salary when available
- `source`: source platform name
- `url`: original offer URL
- `description`: normalized offer description
- `skills`: normalized list of skills
- `remote`: remote work policy when available
- `required_experience`: required experience level when available
- `created_by`: optional foreign key to the user who created the offer
- `created_at`: creation timestamp
- `updated_at`: update timestamp

### Relationships

- one role can be assigned to many users
- each user must have exactly one role
- imported offers can exist without a creator
- company-created offers can be linked to the user who created them through `offers.created_by`
- company users can manage their own company-created offers through the backend company routes

### Constraints currently defined

- `roles.name` is unique and required
- `users.email` is unique and required
- `users.role_id` is required and references `roles.id`
- `offers.external_id` is unique when present
- `offers.created_by` references `users.id` and is set to `NULL` if the user is deleted
- primary keys are defined on all three tables

### Migrations

`001_init.sql`

- enables UUID generation
- creates `roles`
- creates `users`
- creates `offers`
- inserts default roles

`002_add_offer_rich_fields.sql`

- adds `skills`
- adds `remote`
- adds `required_experience`

`003_add_offer_created_by.sql`

- adds `created_by`
- links company-created offers to `users.id`
- keeps offers when the creator user is deleted by setting `created_by` to `NULL`

`004_add_user_profile_fields.sql`

- adds `first_name`
- adds `last_name`
- allows the application to display a user's first name without relying on frontend-only placeholders

`005_add_user_birth_date.sql`

- adds `birth_date`
- supports the editable profile modal without storing this value only in the browser

### Development seed

`database/seeds/seed_dev.sql` currently ensures the default roles exist and creates or updates a development admin account.
This seed is intended for local development and demonstrations, not for production credentials.

### Persistence strategy

The PostgreSQL container stores its data through the Docker volume `db_data` defined in `docker-compose.yml`.
This allows the database state to survive container restarts in local development.

## Trade-off

This schema favors clarity and implementation speed over advanced modeling.

Benefits:

- easy to understand and present
- enough structure for authentication, authorization, offer ingestion, analytics, and recommendations
- consistent with the current backend models and SQL queries

Limits:

- no audit or event tables yet
- no normalization of companies or locations yet
- no explicit indexing strategy beyond primary and unique constraints yet
- offers are not yet linked to user-level actions such as bookmarks or applications
- company ownership is stored directly on `offers` rather than through a separate company table

## Assumptions And Possible Changes

This document reflects the current repository state and is expected to evolve with the backend and data layers.
The following points may still change later:

- additional offer fields if analytics or AI features require more detail
- dedicated tables for user preferences, saved offers, or ingestion history
- extra indexes for search and filtering performance
- stricter constraints depending on final business rules

## Database Dockerfile

The `database/` directory is built into a custom PostgreSQL image that auto-runs migrations and seeds on first start:

```dockerfile
FROM postgres:16-alpine

COPY migrations/ /docker-entrypoint-initdb.d/
COPY seeds/ /docker-entrypoint-initdb.d/
```

Files placed in `/docker-entrypoint-initdb.d/` are executed in alphabetical order when the container initializes an empty data directory. This means all migration files run before the seed, provided the naming convention (`001_`, `002_`, …) is respected.

## Evidence

- schema migrations: `database/migrations/001_init.sql`, `database/migrations/002_add_offer_rich_fields.sql`, `database/migrations/003_add_offer_created_by.sql`, `database/migrations/004_add_user_profile_fields.sql`, `database/migrations/005_add_user_birth_date.sql`
- development seed: `database/seeds/seed_dev.sql`
- role and user mapping: `backend/src/models/Role.model.js`, `backend/src/models/User.model.js`
- offer mapping and persistence: `backend/src/models/Offer.model.js`
- database connection target: `backend/src/config/db.js`
