import { z } from 'zod';

export const AUDIT_ACTIONS = [
  'reset_worker_access',
  'update_worker',
  'deactivate_worker',
  'reactivate_worker',
  'update_company',
  'suspend_company',
  'reactivate_company',
  'update_legal_name',
  'start_worker_condition',
  'end_worker_condition',
  'update_worker_condition',
  'void_service_period',
  'update_service_period_note',
  'apply_correction',
  'dispute_correction',
  'update_weekly_salary',
  'update_week_start',
  'create_incident',
  'void_incident',
] as const;

export const AUDIT_ENTITIES = ['company', 'service_period', 'worker', 'worker_condition', 'correction', 'weekly_salary', 'incident'] as const;

export const AUDIT_ACTOR_TYPES = ['admin', 'owner', 'worker'] as const;

const AuditValueSchema = z.record(z.string(), z.unknown()).nullable();

// Una entrada de la bitácora de una empresa en el panel del admin (solo la empresa y sus periodos).
export const AuditLogForAdminSchema = z.object({
  id: z.number(),
  action: z.enum(AUDIT_ACTIONS),
  oldValue: AuditValueSchema,
  newValue: AuditValueSchema,
  reason: z.string().nullable(),
  createdAt: z.string(),
  actor: z.object({
    type: z.enum(AUDIT_ACTOR_TYPES),
    name: z.string().nullable(),
  }),
});

// Una entrada de la bitácora en el panel del dueño: todo lo de su empresa, con el trabajador al que toca (null en las de la empresa).
export const AuditLogForOwnerSchema = z.object({
  id: z.number(),
  action: z.enum(AUDIT_ACTIONS),
  oldValue: AuditValueSchema,
  newValue: AuditValueSchema,
  reason: z.string().nullable(),
  createdAt: z.string(),
  actor: z.object({
    type: z.enum(AUDIT_ACTOR_TYPES),
    name: z.string().nullable(),
  }),
  worker: z
    .object({
      publicId: z.string(),
      fullName: z.string(),
    })
    .nullable(),
});

export type TAuditAction = (typeof AUDIT_ACTIONS)[number];
export type TAuditEntity = (typeof AUDIT_ENTITIES)[number];
export type TAuditActorType = (typeof AUDIT_ACTOR_TYPES)[number];
export type TAuditLogForAdmin = z.infer<typeof AuditLogForAdminSchema>;
export type TAuditLogForOwner = z.infer<typeof AuditLogForOwnerSchema>;
export type TAuditLog = TAuditLogForAdmin | TAuditLogForOwner;
