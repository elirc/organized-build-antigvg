# API Reference

*Note: All endpoints except `/auth/login` require a valid JWT Bearer token.*

## Auth
- `POST /auth/login`
  - Body: `{ email, password }`
  - Returns: `{ accessToken, user }`
- `GET /auth/me`
  - Returns current logged-in user profile.

## Companies
- `GET /companies` (Roles: Ops, Client)
- `POST /companies` (Roles: Ops)
- `GET /companies/:id` 

## Workers
- `GET /workers` (Roles: Ops, Client)
- `POST /workers` (Roles: Ops, Client Admin)
- `GET /workers/:id` (Worker can only access their own id)
- `PATCH /workers/:id`
- `PATCH /workers/:id/status` (Roles: Ops only)

## Onboarding
- `GET /workers/:workerId/onboarding`
- `PATCH /onboarding/tasks/:taskId`
  - Updates task status (e.g. `TODO` -> `DONE`)

## Support Cases
- `GET /support-cases`
- `POST /support-cases`
- `GET /support-cases/:id`
- `POST /support-cases/:id/comments`

## Audit Logs
- `GET /audit-logs` (Roles: Ops, Platform Admin)
