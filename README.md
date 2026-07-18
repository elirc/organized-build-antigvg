# GlobalWorkforce OS

A production-minded, multi-tenant Employer of Record (EOR) operations platform built as a learning resource for software engineers.

## Features
- **Multi-Tenancy**: Data is strictly isolated between client organizations.
- **Role-Based Access Control**: 5 distinct roles (`PLATFORM_ADMIN`, `INTERNAL_OPS`, `CLIENT_ADMIN`, `CLIENT_HR`, `WORKER`).
- **Domain Logic**: Complex state transitions for Contracts, Onboarding, and Payroll.
- **Audit Logging**: Automatic tracking of critical actions.
- **Monorepo**: Shared validation and types between frontend and backend.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, React Router, React Query, React Hook Form, Zod.
- **Backend**: Node.js, NestJS, Prisma, PostgreSQL.
- **Testing**: Jest, Playwright.

## Setup Instructions

1. **Prerequisites**: Node v18+, Docker.
2. **Install**: `npm install`
3. **Database**: `docker-compose up -d` (Requires Docker Desktop running)
4. **Migrate & Seed**: 
   ```bash
   npm run prisma:migrate
   npm run prisma:seed
   ```
5. **Start**: `npm run dev`

*(Note: If Docker is not running, the application cannot connect to the database. You will need to install PostgreSQL locally or start the Docker daemon).*

## Demo Accounts
Use password: `Password123!`

- `platform.admin@example.com` (All access)
- `ops@example.com` (Internal Operations)
- `client.admin@acme.example.com` (Client Admin)
- `hr@acme.example.com` (Client HR)
- `worker.one@example.com` (Worker)

## Documentation
Please check the `/docs` folder for extensive documentation on Architecture, Data Models, Auth, and a Learning Guide.
