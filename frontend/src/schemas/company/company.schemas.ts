import { z } from 'zod';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { PERSON_TYPES } from '../auth/auth.form.schemas';
import { AdminSchema } from '../user/admin/admin.schemas';
import { CompanyServiceSchema, SERVICE_STATUSES, ServicePeriodForOwnerSchema, ServicePeriodForAdminSchema, type TServiceStatus } from './service-period/service-period.schemas';

export const VALIDATION_STATUSES = ['pending', 'approved', 'rejected'] as const;

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];
const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

// Con timeZone se calcula el «hoy» de la empresa en el cliente (p. ej. qué periodo de servicio está vigente).
const CompanySessionBaseSchema = z.object({
  legalName: z.string(),
  tradeName: z.string().nullable(),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  isSuspended: z.boolean(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  serviceStatus: z.enum(SERVICE_STATUSES).nullable(),
});

// La empresa dentro de la sesión del dueño (GET /auth/owner/me). Del servicio, solo el estado: las fechas salen de GET /company/plan.
// El motivo de rechazo no va: la pantalla de rechazada ya pide GET /company para el formulario y lo lee de ahí.
export const OwnerCompanySessionSchema = CompanySessionBaseSchema.extend({
  suspensionReason: z.string().nullable(),
});

// La empresa dentro de la sesión del trabajador (GET /auth/worker/me).
export const WorkerCompanySessionSchema = CompanySessionBaseSchema;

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

// GET /api/company/plan: «Mi plan» del dueño. plan es el del periodo que cubre hoy (o el último); null si no hay periodos.
export const CompanyPlanSchema = z.object({
  plan: z
    .object({
      name: z.string(),
      workerLimit: z.number().nonnegative(),
      monthlyPriceCents: z.number().nonnegative(),
    })
    .nullable(),
  service: CompanyServiceSchema,
  activeWorkersCount: z.number().nonnegative(),
  servicePeriods: z.array(ServicePeriodForOwnerSchema),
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
  servicePeriods: z.array(ServicePeriodForAdminSchema),
  weekStartDay: z.enum(WEEK_DAY_VALUES),
  scheduledWeekStart: z.object({ weekStartDay: z.enum(WEEK_DAY_VALUES), effectiveFrom: z.string() }).nullable(),
  activeWorkersCount: z.number().nonnegative(),
  service: CompanyServiceSchema.nullable(),
  sameRfcCompanies: z.array(
    z.object({
      id: z.number().nonnegative(),
      legalName: z.string(),
      tradeName: z.string().nullable(),
      validationStatus: z.enum(VALIDATION_STATUSES),
      isSuspended: z.boolean(),
      createdAt: z.string().datetime({ offset: true }),
      owner: z.object({ fullName: z.string(), email: z.string() }),
    }),
  ),
});

export type TCompanyForOwner = z.infer<typeof CompanyForOwnerSchema>;
export type TCompanyPlan = z.infer<typeof CompanyPlanSchema>;
export type TCompanyInList = z.infer<typeof CompanyInListSchema>;
export type TCompanyForAdmin = z.infer<typeof CompanyForAdminSchema>;
export type TValidationStatus = (typeof VALIDATION_STATUSES)[number];
/** Filtro de GET /admin/companies: un estado de validación (menos «aprobada», que se ve por su servicio) o uno de servicio; el backend no deja combinarlos (?status= o ?serviceStatus=). */
export type TCompanyStatusFilter = Exclude<TValidationStatus, 'approved'> | TServiceStatus;
