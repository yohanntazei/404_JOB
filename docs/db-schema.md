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
The schema is initialized from `database/migrations/001_init.sql` and seeded with default roles from the same migration.

### Main entities

`roles`

- `id`: integer primary key
- `name`: unique role name

Current intended values:

- `user`
- `admin`

`users`

- `id`: UUID primary key
- `email`: unique user email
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
- `created_at`: creation timestamp
- `updated_at`: update timestamp

### Relationships

- one role can be assigned to many users
- each user must have exactly one role
- offers are currently stored independently from users

### Constraints currently defined

- `roles.name` is unique and required
- `users.email` is unique and required
- `users.role_id` is required and references `roles.id`
- `offers.external_id` is unique when present
- primary keys are defined on all three tables

### Persistence strategy

The PostgreSQL container stores its data through the Docker volume `db_data` defined in `docker-compose.yml`.
This allows the database state to survive container restarts in local development.

## Trade-off

This schema favors clarity and implementation speed over advanced modeling.

Benefits:

- easy to understand and present
- enough structure for authentication, authorization, and offer ingestion
- consistent with the current backend models and SQL queries

Limits:

- no audit or event tables yet
- no normalization of companies, locations, or skills yet
- no explicit indexing strategy beyond primary and unique constraints yet
- offers are not yet linked to user-level actions such as bookmarks or applications

## Assumptions And Possible Changes

This document reflects the current repository state and is expected to evolve with the backend and data layers.
The following points may still change later:

- additional offer fields for analytics or AI features
- dedicated tables for user preferences, saved offers, or ingestion history
- extra indexes for search and filtering performance
- stricter constraints depending on final business rules

## Evidence

- schema migration: `database/migrations/001_init.sql`
- role and user mapping: `backend/src/models/Role.model.js`, `backend/src/models/User.model.js`
- database connection target: `backend/src/config/db.js`
