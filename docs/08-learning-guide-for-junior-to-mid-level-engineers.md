# Learning Guide for Junior to Mid-Level Engineers

Welcome to GlobalWorkforce OS! If you are a junior engineer looking to level up your architectural understanding, this project is designed for you.

## How to Read This Codebase
Don't read it top-to-bottom. Start with the data model (`apps/api/prisma/schema.prisma`). Understand the relationship between `Tenant`, `Company`, and `Worker`.
Next, look at the authentication flow: `apps/api/src/auth`. Understand how a user logs in and receives a JWT.
Then, pick one feature (like `Workers`) and trace a request from the frontend UI (`apps/web/src/pages/Workers`), to the API Client, to the NestJS Controller, down to the Service, and finally to the Prisma query.

## Key Concepts to Master
1. **Multi-Tenancy**: How do we ensure Client A cannot see Client B's data? Look at `TenantGuard` and how `tenantId` is passed into Prisma `where` clauses.
2. **Role-Based Access Control (RBAC)**: How do we prevent a `WORKER` from approving a payroll cycle? Look at `RolesGuard`.
3. **Validation Boundary**: Where is data validated? Look at the Zod schemas in `packages/shared` and how they are used by React Hook Form (frontend) and validation pipes (backend).

## 10 Learning Tasks to Modify the App
1. **Add a new field**: Add a `middleName` field to the Worker model. Update the DB, backend DTOs, and frontend forms.
2. **Enhance Audit Logs**: Currently, audit logs might only trigger on a few actions. Add an interceptor to automatically log whenever an entity is updated.
3. **Build a Workflow Engine**: When a contract is signed, automatically mark the associated onboarding task as DONE.
4. **Implement Soft Delete**: Instead of deleting workers, implement a `deletedAt` field and update queries to ignore deleted records.
5. **Add Pagination**: The worker list currently returns all workers. Add limit/offset parameters to the API and a paginated table component on the frontend.
6. **Feature Flags**: Introduce a simple feature flag service to hide the "Benefits" tab from certain tenants.
7. **File Uploads**: Replace the simulated document upload with a real integration to AWS S3.
8. **Email Notifications**: Add an event emitter when a support case is created, and simulate sending an email.
9. **Extract a Microservice**: The `SupportCases` domain is fairly isolated. Try extracting it into a separate NestJS app.
10. **Write an E2E Test**: Add a new Playwright test for the payroll approval flow.

## 10 Interview Talking Points from this Project
If you study this project, you can confidently discuss:
1. "I built a multi-tenant architecture using strict data isolation via Guards and indexed foreign keys."
2. "I implemented complex role-based access control (RBAC) handling 5 different user personas."
3. "I designed a normalized relational database schema for an Employer of Record platform handling contracts, payroll, and onboarding."
4. "I used a modular monolith approach in NestJS to maintain domain boundaries without the overhead of microservices."
5. "I shared validation logic (Zod) between a React frontend and Node backend using npm workspaces."
6. "I implemented an audit logging system to track critical state changes across the platform."
7. "I built reusable React components (Data Tables, Forms) using a component-driven architecture."
8. "I handled complex state transitions safely (e.g., Contract Draft -> Sent -> Signed)."
9. "I wrote automated tests encompassing unit, integration, and end-to-end flows using Playwright."
10. "I managed local development using Docker Compose for the database to ensure environment parity."
