import { PrismaClient, TenantStatus, UserRole, UserStatus, CompanyStatus, EmploymentStatus, ContractType, ContractStatus, OnboardingPlanStatus, OnboardingTaskType, OnboardingTaskStatus, DocumentType, DocumentStatus, PayrollCycleStatus, PayrollItemStatus, BenefitType, BenefitEnrollmentStatus, SupportCaseCategory, SupportCasePriority, SupportCaseStatus, ComplianceRequirementType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Password for demo users: Password123!
  const passwordHash = await bcrypt.hash('Password123!', 10);

  // 1. Create Platform Admin (no tenant)
  await prisma.user.upsert({
    where: { email: 'platform.admin@example.com' },
    update: {},
    create: {
      email: 'platform.admin@example.com',
      passwordHash,
      firstName: 'Platform',
      lastName: 'Admin',
      role: UserRole.PLATFORM_ADMIN,
    },
  });

  // 2. Create Tenants
  const tenant1 = await prisma.tenant.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme-corp',
      status: TenantStatus.ACTIVE,
    },
  });

  const tenant2 = await prisma.tenant.upsert({
    where: { slug: 'globex' },
    update: {},
    create: {
      name: 'Globex Inc',
      slug: 'globex',
      status: TenantStatus.ACTIVE,
    },
  });

  // 3. Create Users for Tenant 1 (Acme)
  const opsUser = await prisma.user.upsert({
    where: { email: 'ops@example.com' },
    update: {},
    create: {
      tenantId: tenant1.id,
      email: 'ops@example.com',
      passwordHash,
      firstName: 'Internal',
      lastName: 'Ops',
      role: UserRole.INTERNAL_OPS,
    },
  });

  const clientAdmin = await prisma.user.upsert({
    where: { email: 'client.admin@acme.example.com' },
    update: {},
    create: {
      tenantId: tenant1.id,
      email: 'client.admin@acme.example.com',
      passwordHash,
      firstName: 'Alice',
      lastName: 'Admin',
      role: UserRole.CLIENT_ADMIN,
    },
  });

  const hrUser = await prisma.user.upsert({
    where: { email: 'hr@acme.example.com' },
    update: {},
    create: {
      tenantId: tenant1.id,
      email: 'hr@acme.example.com',
      passwordHash,
      firstName: 'Hannah',
      lastName: 'HR',
      role: UserRole.CLIENT_HR,
    },
  });

  const workerUser = await prisma.user.upsert({
    where: { email: 'worker.one@example.com' },
    update: {},
    create: {
      tenantId: tenant1.id,
      email: 'worker.one@example.com',
      passwordHash,
      firstName: 'Will',
      lastName: 'Worker',
      role: UserRole.WORKER,
    },
  });

  // 4. Create Countries & Compliance Requirements
  let countryUS = await prisma.country.findUnique({ where: { code: 'US' } });
  if (!countryUS) {
    countryUS = await prisma.country.create({
      data: {
        code: 'US',
        name: 'United States',
        currencyCode: 'USD',
        payrollFrequency: 'BI_WEEKLY',
        requiresLocalContract: true,
        requiresRightToWorkCheck: true,
      },
    });

    await prisma.complianceRequirement.createMany({
      data: [
        {
          countryId: countryUS.id,
          name: 'I-9 Form',
          description: 'Right to work check for US employees',
          requirementType: ComplianceRequirementType.RIGHT_TO_WORK,
          isRequired: true,
        },
        {
          countryId: countryUS.id,
          name: 'W-4 Form',
          description: 'Tax withholding form',
          requirementType: ComplianceRequirementType.DOCUMENT,
          isRequired: true,
        },
      ],
    });
  }

  // 5. Create Companies
  const company1 = await prisma.company.create({
    data: {
      tenantId: tenant1.id,
      name: 'Acme US Operations',
      legalName: 'Acme US LLC',
      industry: 'Technology',
      headquartersCountry: 'US',
      status: CompanyStatus.ACTIVE,
      primaryContactName: 'Alice Admin',
      primaryContactEmail: 'client.admin@acme.example.com',
    },
  });

  // 6. Create Worker
  const worker1 = await prisma.worker.create({
    data: {
      tenantId: tenant1.id,
      companyId: company1.id,
      userId: workerUser.id,
      firstName: 'Will',
      lastName: 'Worker',
      email: 'worker.one@example.com',
      countryCode: 'US',
      jobTitle: 'Software Engineer',
      department: 'Engineering',
      employmentStatus: EmploymentStatus.ACTIVE,
      startDate: new Date('2026-01-01'),
    },
  });

  // 7. Create Contract
  const contract1 = await prisma.employmentContract.create({
    data: {
      tenantId: tenant1.id,
      workerId: worker1.id,
      countryId: countryUS.id,
      contractType: ContractType.FULL_TIME,
      status: ContractStatus.ACTIVE,
      compensationAmount: 120000,
      compensationCurrency: 'USD',
      effectiveDate: new Date('2026-01-01'),
    },
  });

  // 8. Create Onboarding Plan & Tasks
  const plan = await prisma.onboardingPlan.create({
    data: {
      tenantId: tenant1.id,
      workerId: worker1.id,
      status: OnboardingPlanStatus.COMPLETED,
      completedAt: new Date('2025-12-31'),
    },
  });

  await prisma.onboardingTask.create({
    data: {
      tenantId: tenant1.id,
      onboardingPlanId: plan.id,
      title: 'Upload Passport',
      taskType: OnboardingTaskType.DOCUMENT_UPLOAD,
      assignedToRole: UserRole.WORKER,
      status: OnboardingTaskStatus.DONE,
      completedAt: new Date('2025-12-25'),
    },
  });

  // 9. Documents
  await prisma.document.create({
    data: {
      tenantId: tenant1.id,
      workerId: worker1.id,
      uploadedByUserId: workerUser.id,
      documentType: DocumentType.PASSPORT,
      fileName: 'passport_scan.pdf',
      status: DocumentStatus.APPROVED,
    },
  });

  // 10. Support Case
  const case1 = await prisma.supportCase.create({
    data: {
      tenantId: tenant1.id,
      workerId: worker1.id,
      companyId: company1.id,
      createdByUserId: workerUser.id,
      assignedToUserId: opsUser.id,
      category: SupportCaseCategory.PAYROLL,
      priority: SupportCasePriority.MEDIUM,
      status: SupportCaseStatus.IN_PROGRESS,
      subject: 'Incorrect tax withholding',
      description: 'My recent payslip seems to have too much tax withheld.',
    },
  });

  await prisma.supportCaseComment.create({
    data: {
      tenantId: tenant1.id,
      supportCaseId: case1.id,
      authorUserId: opsUser.id,
      body: 'Looking into this with the local payroll team.',
      isInternal: false,
    },
  });
  
  await prisma.supportCaseComment.create({
    data: {
      tenantId: tenant1.id,
      supportCaseId: case1.id,
      authorUserId: opsUser.id,
      body: 'Local partner made a mistake on W-4 translation. Fixing.',
      isInternal: true,
    },
  });

  // 11. Audit Log
  await prisma.auditLog.create({
    data: {
      tenantId: tenant1.id,
      actorUserId: opsUser.id,
      action: 'WORKER_ACTIVATED',
      entityType: 'Worker',
      entityId: worker1.id,
      metadata: { reason: 'Onboarding complete' },
    },
  });

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
