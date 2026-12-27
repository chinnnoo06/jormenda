import { z } from 'zod';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { WorkerCompanySessionSchema } from '../../company/company.schemas';
import { WorkerConditionSchema } from './condition/condition.schemas';

const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

export const WORKER_STATUSES = ['active', 'inactive'] as const;
// Activada = ya definió su contraseña (hasAccess).
export const WORKER_ACCOUNT_STATUSES = ['activated', 'pending'] as const;

// GET /auth/worker/me
export const WorkerSessionSchema = z.object({
  publicId: z.string(),
  fullName: z.string(),
  username: z.string(),
  avatar: z.string().nullable(),
  company: WorkerCompanySessionSchema,
  pendingLegal: z.boolean(),
});

// GET /workers: una fila de la lista. Las fechas sin hora (hireDate, terminationDate) son fechas locales.
export const WorkerInListSchema = z.object({
  publicId: z.string(),
  employeeNumber: z.string().nullable(),
  fullName: z.string(),
  username: z.string(),
  avatar: z.string().nullable(),
  position: z.string(),
  isActive: z.boolean(),
  activatedAt: z.string().datetime({ offset: true }).nullable(),
  hireDate: z.string(),
  terminationDate: z.string().nullable(),
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
  hasAccess: z.boolean(),
});

// GET /workers/:workerId. Horario en «HH:mm:ss» (columna TIME); isMinor y la condición, a la fecha de hoy de la empresa.
export const WorkerForOwnerSchema = z.object({
  publicId: z.string(),
  employeeNumber: z.string().nullable(),
  username: z.string(),
  fullName: z.string(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  avatar: z.string().nullable(),
  birthDate: z.string(),
  curp: z.string(),
  position: z.string(),
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
  restDay: z.enum(WEEK_DAY_VALUES),
  hireDate: z.string(),
  terminationDate: z.string().nullable(),
  isActive: z.boolean(),
  activatedAt: z.string().datetime({ offset: true }).nullable(),
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
  createdAt: z.string().datetime({ offset: true }),
  hasAccess: z.boolean(),
  isMinor: z.boolean(),
  currentCondition: WorkerConditionSchema.nullable(),
});

// GET /worker: su propio perfil (Ajustes › Perfil), sin salarios ni condición.
export const WorkerProfileSchema = z.object({
  publicId: z.string(),
  employeeNumber: z.string().nullable(),
  username: z.string(),
  fullName: z.string(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  avatar: z.string().nullable(),
  birthDate: z.string(),
  curp: z.string(),
  position: z.string(),
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
  restDay: z.enum(WEEK_DAY_VALUES),
  hireDate: z.string(),
  company: z.object({
    legalName: z.string(),
    tradeName: z.string().nullable(),
    logo: z.string().nullable(),
  }),
});

export type TWorkerSession = z.infer<typeof WorkerSessionSchema>;
export type TWorkerProfile = z.infer<typeof WorkerProfileSchema>;
export type TWorkerInList = z.infer<typeof WorkerInListSchema>;
export type TWorkerForOwner = z.infer<typeof WorkerForOwnerSchema>;
export type TWorkerStatus = (typeof WORKER_STATUSES)[number];
export type TWorkerAccountStatus = (typeof WORKER_ACCOUNT_STATUSES)[number];
// Un solo filtro de la lista: de baja, o la cuenta de los activos (igual que TCompanyStatusFilter).
export type TWorkerStatusFilter = Exclude<TWorkerStatus, 'active'> | TWorkerAccountStatus;
