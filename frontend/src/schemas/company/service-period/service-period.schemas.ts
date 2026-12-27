import { z } from 'zod';
import { PlanSchema } from '../plan/plan.schemas';

const LOCAL_DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const SERVICE_STATUSES = ['active', 'expiring_soon', 'grace', 'expired', 'suspended'] as const;

// Estado del servicio, calculado con los periodos; null mientras la empresa no está aprobada. endsOn, graceEndsOn y daysLeft en null si no tiene un periodo iniciado.
export const CompanyServiceSchema = z.object({
  status: z.enum(SERVICE_STATUSES),
  endsOn: z.string().nullable(),
  graceEndsOn: z.string().nullable(),
  daysLeft: z.number().nullable(),
});

// Un periodo de servicio dentro del detalle de la empresa (GET /admin/companies/:companyId). Las fechas de inicio y fin son fechas locales de la empresa.
export const ServicePeriodForAdminSchema = z.object({
  id: z.number().nonnegative(),
  months: z.number().nonnegative(),
  startDate: LOCAL_DATE,
  endDate: LOCAL_DATE,
  endedEarlyOn: LOCAL_DATE.nullable(),
  amountCents: z.number().nonnegative(),
  note: z.string().nullable(),
  voidedAt: z.string().datetime({ offset: true }).nullable(),
  voidReason: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
  plan: PlanSchema.pick({ id: true, name: true }),
});

// Un periodo en «Mi plan» del dueño (GET /company/plan): sin anulados ni la nota interna del admin.
export const ServicePeriodForOwnerSchema = z.object({
  months: z.number().nonnegative(),
  startDate: LOCAL_DATE,
  endDate: LOCAL_DATE,
  endedEarlyOn: LOCAL_DATE.nullable(),
  amountCents: z.number().nonnegative(),
  plan: z.object({
    name: z.string(),
    workerLimit: z.number().nonnegative(),
    monthlyPriceCents: z.number().nonnegative(),
  }),
});

export type TServicePeriodForAdmin = z.infer<typeof ServicePeriodForAdminSchema>;
export type TServicePeriodForOwner = z.infer<typeof ServicePeriodForOwnerSchema>;
export type TServiceStatus = (typeof SERVICE_STATUSES)[number];
export type TCompanyService = z.infer<typeof CompanyServiceSchema>;
