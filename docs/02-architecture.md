# Architecture

## Modular Monolith
GlobalWorkforce OS is built as a **Modular Monolith**. Instead of splitting the application into microservices, we keep all business logic within a single deployable backend (NestJS). This approach is chosen because:
1. **Reduced Operational Complexity**: Easier to deploy, test, and run locally.
2. **Data Consistency**: Easy to manage transactions across domains (e.g., completing an onboarding task automatically updates the worker's status).
3. **Refactoring**: Easier to refactor code and boundaries before network boundaries are introduced.

## Directory Structure
The repository is a Monorepo managed with npm workspaces:
- `apps/web`: React SPA built with Vite.
- `apps/api`: NestJS REST API.
- `packages/shared`: Shared TypeScript types, enums, and Zod schemas.

## Backend (NestJS + Prisma)
- **Controllers**: Handle incoming HTTP requests, route them to services, and format responses.
- **Services**: Contain the core business logic.
- **Prisma**: Acts as our ORM. It provides a strongly typed database client and handles migrations.
- **Guards**: `JwtAuthGuard`, `RolesGuard`, and `TenantGuard` protect routes and enforce authorization at the request level.

## Frontend (React + Vite)
- **Component-Driven**: UI is built with reusable React components.
- **State Management**: React Query handles server state (caching, fetching, mutating). Local state is handled via React hooks.
- **Routing**: React Router handles SPA navigation.
- **Forms**: React Hook Form combined with Zod for robust client-side validation.

## Database (PostgreSQL)
A relational database is crucial for an EOR platform due to complex relationships (Tenants -> Companies -> Workers -> Contracts) and strict data integrity requirements. Prisma handles schema modeling and migrations.
