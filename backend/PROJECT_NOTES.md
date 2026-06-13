# Project Notes — Humara Pandit Astrologer CRM

## Architecture Decisions

### MVC Pattern

The project follows a strict MVC separation:

- **Routes** — Define HTTP endpoints only; no business logic or SQL.
- **Controllers** — Handle request validation, call models, and format responses.
- **Models** — Contain all PostgreSQL queries using parameterized statements.

This keeps concerns isolated and makes the codebase easy to navigate and extend.

### No ORM

Raw SQL via the `pg` Pool was chosen intentionally:

- Full control over queries and performance
- No ORM learning curve or migration tooling overhead
- Aligns with internship challenge requirements
- Parameterized queries (`$1`, `$2`, …) prevent SQL injection

### Stateless JWT Authentication

JWT tokens are used instead of server-side sessions:

- Scales easily without shared session storage
- Works well for SPA/mobile frontends
- Token payload includes `id`, `email`, and `role`

The `authMiddleware` verifies the token on every protected request and attaches the user to `req.user`.

### Multi-Tenant Data Isolation

Every client, consultation, and appointment query is scoped through `user_id`:

- Clients belong directly to a user (`clients.user_id`)
- Consultations and appointments join through `clients` to enforce ownership
- A user cannot read or modify another astrologer's data

## Database Decisions

### Foreign Keys with CASCADE

- `clients.user_id` → `users.id` ON DELETE CASCADE
- `consultations.client_id` → `clients.id` ON DELETE CASCADE
- `appointments.client_id` → `clients.id` ON DELETE CASCADE

Deleting a user removes their clients and all related records. Deleting a client removes their consultations and appointments.

### Indexes

Indexes on `user_id`, `client_id`, and `appointment_date` support common query patterns (listing clients, filtering appointments).

### Default Values

- `users.role` defaults to `'astrologer'`
- `consultations.payment_status` defaults to `'pending'`
- `appointments.status` defaults to `'scheduled'`

## Assumptions

1. **Single role focus** — The primary user is an astrologer; `role` is stored for future admin/support roles but not enforced beyond registration.
2. **One astrologer per account** — Each registered user manages their own client list independently.
3. **Date/time formats** — API accepts ISO date (`YYYY-MM-DD`) and time (`HH:MM:SS`) strings; PostgreSQL handles parsing.
4. **Payment status values** — Free-form strings (`pending`, `paid`, etc.); no enum constraint at DB level for flexibility.
5. **Appointment statuses** — Expected values: `scheduled`, `confirmed`, `completed`, `cancelled`; stored as VARCHAR without DB enum.

## Limitations

- No pagination on list endpoints — may be slow with large datasets
- Consultations and appointments have create/list only — no update or delete endpoints yet
- No email verification or password reset flow
- JWT secret must be rotated manually in production
- No request rate limiting
- Minimal input validation (basic checks only, no schema library)
- No automated test suite included

## Future Improvements

1. Add Joi/express-validator for robust request validation
2. Implement pagination (`?page=1&limit=20`) on all list routes
3. Add PUT/DELETE for consultations and appointments
4. Refresh token rotation and logout/token blacklist
5. Winston or Pino structured logging
6. Jest + Supertest integration tests
7. Docker Compose with PostgreSQL for one-command setup
8. Swagger/OpenAPI documentation
9. Role-based access control (admin vs astrologer)
10. Soft deletes with `deleted_at` column for audit trail
