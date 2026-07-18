# Testing Strategy

We employ a multi-layered testing approach to ensure reliability and teach enterprise testing patterns.

## Backend Tests (Jest)
1. **Unit Tests**: Focus on specific business logic inside services (e.g., ensuring a contract status transition is valid, calculating payroll totals).
2. **Integration Tests**: Focus on API endpoints, Guards, and Database interactions. We use an in-memory SQLite or test Postgres DB to ensure the `TenantGuard` and `RolesGuard` successfully block unauthorized requests.

## Frontend Tests (Vitest/Jest)
- **Component Tests**: Render complex components (like the reusable DataTable) and assert they display loading, empty, and data states correctly.
- **Form Validation Tests**: Assert that Zod schemas correctly catch invalid inputs (e.g., negative compensation).

## End-to-End Tests (Playwright)
We use Playwright to simulate a real user browser session for critical workflows.
**Key E2E Flow:**
1. Login as an Internal Ops user.
2. Navigate to Companies and create a new Company.
3. Navigate to Workers and create a new Worker.
4. Verify the worker is created and onboarding tasks are generated.

## Running Tests
- Backend Unit: `npm run test:api`
- E2E Tests: `npm run test:e2e`
