import { z } from 'zod';
import { PlanSchema } from '../plan/plan.schemas';

const LOCAL_DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

// Un periodo de servicio dentro del detalle de la empresa (GET /admin/companies/:companyId). Las fechas de inicio y fin son fechas locales de la empresa.
export const ServicePeriodSchema = z.object({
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

export type TServicePeriod = z.infer<typeof ServicePeriodSchema>;
