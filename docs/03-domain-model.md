# Domain Model

## Core Entities

### Tenant
The highest-level organizational unit. A tenant represents an instance of the platform isolated from others. Almost all other entities belong to a `Tenant`.

### User
A person who can log in to the system. Users have roles (`PLATFORM_ADMIN`, `INTERNAL_OPS`, `CLIENT_ADMIN`, `CLIENT_HR`, `WORKER`).

### Company
A client company that uses the EOR services to hire workers. Belongs to a Tenant.

### Worker
The employee being hired. A worker belongs to a Company and a Tenant. A Worker record contains employment status, department, and job title. It is linked to a `User` record if they have login access.

### Country & ComplianceRequirement
`Country` stores global payroll rules. `ComplianceRequirement` defines the specific documents or acknowledgments a worker in that country must provide during onboarding (e.g., I-9 in the US).

### EmploymentContract
Defines the legal agreement between the worker and the EOR, including compensation, effective date, and status.

### OnboardingPlan & OnboardingTask
When a worker is hired, an `OnboardingPlan` is generated. It contains multiple `OnboardingTask`s based on `ComplianceRequirement`s.

### Document
Files uploaded by users, such as passports, tax forms, or signed contracts. 

### PayrollCycle & PayrollItem
A `PayrollCycle` is created per country/company for a specific period. `PayrollItem`s are the individual line items (salary, deductions) for each worker within that cycle.

### BenefitEnrollment
Tracks the benefits (Health, Dental, Retirement) a worker is enrolled in.

### SupportCase
A ticketing system for tracking issues. Includes `SupportCaseComment`s for conversation thread.
