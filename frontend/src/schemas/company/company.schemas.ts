import { z } from 'zod';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/catalogs';
import { PERSON_TYPES } from '../auth/auth.form.schemas';
import { AdminSchema } from '../user/admin/admin.schemas';
import { ServicePeriodSchema } from './service-period/service-period.schemas';

export const VALIDATION_STATUSES = ['pending', 'approved', 'rejected'] as const;
export const SERVICE_STATUSES = ['active', 'expiring_soon', 'grace', 'expired', 'suspended'] as const;

// Estado del servicio; null mientras la empresa no está aprobada. endsOn y daysLeft en null si no tiene un periodo iniciado.
export const CompanyServiceSchema = z.object({
  status: z.enum(SERVICE_STATUSES),
  endsOn: z.string().nullable(),
  daysLeft: z.number().nullable(),
});

const CompanySessionBaseSchema = z.object({
  legalName: z.string(),
  tradeName: z.string().nullable(),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  isSuspended: z.boolean(),
});

// La empresa dentro de la sesión del dueño (GET /auth/owner/me).
export const OwnerCompanySessionSchema = CompanySessionBaseSchema.extend({
  rejectionReason: z.string().nullable(),
  suspensionReason: z.string().nullable(),
  service: CompanyServiceSchema.nullable(),
});

// La empresa dentro de la sesión del trabajador (GET /auth/worker/me): solo el estado, sin fechas del cobro.
export const WorkerCompanySessionSchema = CompanySessionBaseSchema.extend({
  serviceStatus: z.enum(SERVICE_STATUSES).nullable(),
});

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];
const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

// GET /api/company: la empresa completa del dueño (responde aunque no esté aprobada).
export const CompanyForOwnerSchema = z.object({
  personType: z.enum(PERSON_TYPES),
  legalName: z.string(),
  tradeName: z.string().nullable(),
  rfc: z.string(),
  address: z.string(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  rejectionReason: z.string().nullable(),
  isSuspended: z.boolean(),
  suspensionReason: z.string().nullable(),
  createdAt: z.string(),
  industry: z.object({ id: z.number(), name: z.string() }),
  state: z.object({ id: z.number(), name: z.string() }),
  weekStartDay: z.enum(WEEK_DAY_VALUES),
  scheduledWeekStart: z.object({ weekStartDay: z.enum(WEEK_DAY_VALUES), effectiveFrom: z.string() }).nullable(),
});

// Una fila de la lista de empresas del admin (GET /api/admin/companies).
export const CompanyInListSchema = z.object({
  id: z.number().nonnegative(),
  personType: z.enum(PERSON_TYPES),
  legalName: z.string(),
  tradeName: z.string().nullable(),
  rfc: z.string(),
  logo: z.string().nullable(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  validationStatus: z.enum(VALIDATION_STATUSES),
  isSuspended: z.boolean(),
  createdAt: z.string().datetime({ offset: true }),
  industry: z.object({ id: z.number(), name: z.string() }),
  state: z.object({ id: z.number(), name: z.string() }),
  service: CompanyServiceSchema.nullable(),
});

// GET /api/admin/companies/:companyId: el detalle de una empresa para el admin (con su dueño y todos sus periodos, anulados incluidos).
export const CompanyForAdminSchema = z.object({
  id: z.number().nonnegative(),
  personType: z.enum(PERSON_TYPES),
  legalName: z.string(),
  tradeName: z.string().nullable(),
  rfc: z.string(),
  address: z.string(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  rejectionReason: z.string().nullable(),
  validatedAt: z.string().datetime({ offset: true }).nullable(),
  validatedBy: AdminSchema.nullable(),
  isSuspended: z.boolean(),
  suspensionReason: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
  industry: z.object({ id: z.number(), name: z.string() }),
  state: z.object({ id: z.number(), name: z.string() }),
  owner: z
    .object({
      id: z.number().nonnegative(),
      fullName: z.string(),
      email: z.string(),
      phone: z.string(),
      avatar: z.string().nullable(),
      isVerified: z.boolean(),
      lastAccessAt: z.string().datetime({ offset: true }).nullable(),
      createdAt: z.string().datetime({ offset: true }),
    })
    .nullable(),
  servicePeriods: z.array(ServicePeriodSchema),
  weekStartDay: z.enum(WEEK_DAY_VALUES),
  scheduledWeekStart: z.object({ weekStartDay: z.enum(WEEK_DAY_VALUES), effectiveFrom: z.string() }).nullable(),
  activeWorkersCount: z.number().nonnegative(),
  service: CompanyServiceSchema.nullable(),
});

export type TCompanyForOwner = z.infer<typeof CompanyForOwnerSchema>;
export type TCompanyInList = z.infer<typeof CompanyInListSchema>;
export type TCompanyForAdmin = z.infer<typeof CompanyForAdminSchema>;
export type TValidationStatus = (typeof VALIDATION_STATUSES)[number];
export type TServiceStatus = (typeof SERVICE_STATUSES)[number];
export type TCompanyService = z.infer<typeof CompanyServiceSchema>;
export type TOwnerCompanySession = z.infer<typeof OwnerCompanySessionSchema>;
export type TWorkerCompanySession = z.infer<typeof WorkerCompanySessionSchema>;
