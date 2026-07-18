# Auth, Security & RBAC

## Authentication
- **JWT (JSON Web Tokens)**: Used for stateless authentication. 
- **Flow**: User logs in -> Server validates credentials and returns a JWT -> Client sends JWT in the `Authorization: Bearer <token>` header for subsequent requests.

## Role-Based Access Control (RBAC)
We define strict roles:
- `PLATFORM_ADMIN`: Has access to all tenants and all data.
- `INTERNAL_OPS`: Has access to operational data across all tenants (in a real app, this might be restricted to assigned tenants).
- `CLIENT_ADMIN`: Can manage company data and view workers within their tenant.
- `CLIENT_HR`: Can assist with onboarding and support cases, but cannot approve payroll or contracts.
- `WORKER`: Can only view/edit their own profile, onboarding tasks, and support cases.

## Tenant Isolation
Multi-tenancy is enforced at the database query level. 
- A `TenantGuard` or Request scoped service extracts the `tenantId` from the user's JWT.
- All Prisma queries MUST include `where: { tenantId }` to prevent cross-tenant data leaks.
- `PLATFORM_ADMIN` users bypass this check.

## Security Assumptions
- Passwords are hashed using `bcrypt`.
- JWTs have a reasonable expiration time.
- Inputs are validated using `zod` to prevent injection attacks.
- Internal comments on Support Cases are hidden from `CLIENT_HR` and `WORKER` roles via API serialization.
