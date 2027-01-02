import { z } from 'zod';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { AdminSchema } from '../user/admin/admin.schemas';
import { CompanyServiceSchema, SERVICE_STATUSES, ServicePeriodForOwnerSchema, ServicePeriodForAdminSchema, type TServiceStatus } from './service-period/service-period.schemas';

export const PERSON_TYPES = ['individual', 'legal_entity'] as const;
export const VALIDATION_STATUSES = ['not_submitted', 'pending', 'approved', 'rejected'] as const;

const LOCAL_DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];
const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

// Con timeZone se calcula el «hoy» de la empresa en el cliente (p. ej. qué periodo de servicio está vigente).
// Los datos legales (razón social, RFC…) son null hasta que el dueño activa la cuenta.
const CompanySessionBaseSchema = z.object({
  legalName: z.string().nullable(),
  tradeName: z.string(),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  isSuspended: z.boolean(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  serviceStatus: z.enum(SERVICE_STATUSES),
});

// La empresa dentro de la sesión del dueño (GET /auth/owner/me): con el fin del servicio (o de la prueba) y los días que faltan, para el aviso del layout.
export const OwnerCompanySessionSchema = CompanySessionBaseSchema.extend({
  rejectionReason: z.string().nullable(),
  suspensionReason: z.string().nullable(),
  serviceEndsOn: LOCAL_DATE.nullable(),
  serviceDaysLeft: z.number().nullable(),
});

// La empresa dentro de la sesión del trabajador (GET /auth/worker/me).
export const WorkerCompanySessionSchema = CompanySessionBaseSchema;

// GET /api/company: la empresa completa del dueño (responde aunque no esté aprobada).
export const CompanyForOwnerSchema = z.object({
  personType: z.enum(PERSON_TYPES).nullable(),
  legalName: z.string().nullable(),
  tradeName: z.string(),
  rfc: z.string().nullable(),
  address: z.string().nullable(),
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

// Fundadora: el descuento y los lugares extra, cada uno hasta su fecha (inclusive). growthBonus es el bono de lugares que corre hoy (0 si ya terminó).
export const CompanyFounderSchema = z.object({
  since: LOCAL_DATE,
  discountPercent: z.number().nonnegative(),
  discountUntil: LOCAL_DATE,
  growthBonus: z.number().nonnegative(),
  growthUntil: LOCAL_DATE,
});

// GET /api/company/plan: «Mi plan» del dueño. currentPeriod es el que cubre hoy (null en la prueba o sin periodo vigente).
// workerLimit = trabajadores activos que caben hoy (los de la prueba o los lugares + el bono de fundadora).
export const CompanyPlanSchema = z.object({
  validationStatus: z.enum(VALIDATION_STATUSES),
  service: CompanyServiceSchema,
  currentPeriod: ServicePeriodForOwnerSchema.nullable(),
  activeWorkersCount: z.number().nonnegative(),
  workerLimit: z.number().nonnegative(),
  founder: CompanyFounderSchema.nullable(),
  servicePeriods: z.array(ServicePeriodForOwnerSchema),
});

// Una fila de la lista de empresas del admin (GET /api/admin/companies).
export const CompanyInListSchema = z.object({
  id: z.number().nonnegative(),
  personType: z.enum(PERSON_TYPES).nullable(),
  legalName: z.string().nullable(),
  tradeName: z.string(),
  rfc: z.string().nullable(),
  logo: z.string().nullable(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  validationStatus: z.enum(VALIDATION_STATUSES),
  isSuspended: z.boolean(),
  trialEndsAt: LOCAL_DATE.nullable(),
  founderSince: LOCAL_DATE.nullable(),
  createdAt: z.string().datetime({ offset: true }),
  industry: z.object({ id: z.number(), name: z.string() }),
  state: z.object({ id: z.number(), name: z.string() }),
  service: CompanyServiceSchema,
});

// GET /api/admin/companies/:companyId: el detalle de una empresa para el admin (con su dueño y todos sus periodos, anulados incluidos).
export const CompanyForAdminSchema = z.object({
  id: z.number().nonnegative(),
  personType: z.enum(PERSON_TYPES).nullable(),
  legalName: z.string().nullable(),
  tradeName: z.string(),
  rfc: z.string().nullable(),
  address: z.string().nullable(),
  timeZone: z.enum(TIME_ZONE_VALUES),
  logo: z.string().nullable(),
  validationStatus: z.enum(VALIDATION_STATUSES),
  rejectionReason: z.string().nullable(),
  validatedAt: z.string().datetime({ offset: true }).nullable(),
  validatedBy: AdminSchema.nullable(),
  isSuspended: z.boolean(),
  suspensionReason: z.string().nullable(),
  trialEndsAt: LOCAL_DATE.nullable(),
  founderSince: LOCAL_DATE.nullable(),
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
  workerLimit: z.number().nonnegative(),
  founderBonus: z.number().nonnegative(),
  service: CompanyServiceSchema,
  sameRfcCompanies: z.array(
    z.object({
      id: z.number().nonnegative(),
      legalName: z.string().nullable(),
      tradeName: z.string(),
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
export type TCompanyFounder = z.infer<typeof CompanyFounderSchema>;
export type TValidationStatus = (typeof VALIDATION_STATUSES)[number];
/** Filtro de GET /admin/companies: un estado de validación (menos «aprobada») o uno de servicio; el backend no deja combinarlos (?status= o ?serviceStatus=). */
export type TCompanyValidationFilter = Exclude<TValidationStatus, 'approved'>;
export type TCompanyStatusFilter = TCompanyValidationFilter | TServiceStatus;

export const isValidationFilter = (filter: TCompanyStatusFilter): filter is TCompanyValidationFilter =>
  filter === 'not_submitted' || filter === 'pending' || filter === 'rejected';
