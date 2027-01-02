import { z } from 'zod';

const LOCAL_DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const SERVICE_STATUSES = ['trial', 'trial_read_only', 'trial_locked', 'active', 'expiring_soon', 'grace', 'expired', 'suspended'] as const;
export const SERVICE_PERIOD_TYPES = ['renewal', 'expansion'] as const;
export const BILLING_CYCLES = ['monthly', 'annual'] as const;
export const PAYMENT_SOURCES = ['manual', 'online'] as const;

// En la prueba, endsOn es su último día y graceEndsOn el último de solo consulta. Todo en null si no hay prueba ni periodo iniciado.
export const CompanyServiceSchema = z.object({
  status: z.enum(SERVICE_STATUSES),
  endsOn: LOCAL_DATE.nullable(),
  graceEndsOn: LOCAL_DATE.nullable(),
  daysLeft: z.number().nullable(),
});

const ServicePeriodBaseSchema = z.object({
  type: z.enum(SERVICE_PERIOD_TYPES),
  seats: z.number().nonnegative(),
  billingCycle: z.enum(BILLING_CYCLES),
  months: z.number().nonnegative(),
  startDate: LOCAL_DATE,
  endDate: LOCAL_DATE,
  endedEarlyOn: LOCAL_DATE.nullable(),
  monthlyPriceCents: z.number().nonnegative(),
  discountPercent: z.number().nonnegative(),
  amountCents: z.number().nonnegative(),
  vatPercent: z.number().nonnegative(),
  vatCents: z.number().nonnegative(),
  totalCents: z.number().nonnegative(),
  isComplimentary: z.boolean(),
});

// Un periodo dentro del detalle de la empresa (GET /admin/companies/:companyId), anulados incluidos.
export const ServicePeriodForAdminSchema = ServicePeriodBaseSchema.extend({
  id: z.number().nonnegative(),
  source: z.enum(PAYMENT_SOURCES),
  paymentReference: z.string().nullable(),
  note: z.string().nullable(),
  voidedAt: z.string().datetime({ offset: true }).nullable(),
  voidReason: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
});

// Un periodo en «Mi plan» del dueño (GET /company/plan): sin anulados ni lo interno del admin.
export const ServicePeriodForOwnerSchema = ServicePeriodBaseSchema;

// POST /admin/companies/:companyId/service-periods/preview: el periodo calculado, sin guardarlo.
export const ServicePeriodQuoteSchema = z.object({
  type: z.enum(SERVICE_PERIOD_TYPES),
  seats: z.number().nonnegative(),
  billingCycle: z.enum(BILLING_CYCLES),
  months: z.number().nonnegative(),
  startDate: LOCAL_DATE,
  endDate: LOCAL_DATE,
  cutOn: LOCAL_DATE.nullable(),
  monthlyPriceCents: z.number().nonnegative(),
  discountPercent: z.number().nonnegative(),
  discountedMonths: z.number().nonnegative(),
  amountCents: z.number().nonnegative(),
  vatPercent: z.number().nonnegative(),
  vatCents: z.number().nonnegative(),
  totalCents: z.number().nonnegative(),
  isComplimentary: z.boolean(),
  becomesFounder: z.boolean(),
});

export type TServicePeriodForAdmin = z.infer<typeof ServicePeriodForAdminSchema>;
export type TServicePeriodForOwner = z.infer<typeof ServicePeriodForOwnerSchema>;
export type TServicePeriodQuote = z.infer<typeof ServicePeriodQuoteSchema>;
export type TServiceStatus = (typeof SERVICE_STATUSES)[number];
export type TServicePeriodType = (typeof SERVICE_PERIOD_TYPES)[number];
export type TBillingCycle = (typeof BILLING_CYCLES)[number];
export type TCompanyService = z.infer<typeof CompanyServiceSchema>;
