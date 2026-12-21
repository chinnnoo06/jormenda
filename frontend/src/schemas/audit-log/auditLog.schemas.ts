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

export type TAuditAction = (typeof AUDIT_ACTIONS)[number];
export type TAuditActorType = (typeof AUDIT_ACTOR_TYPES)[number];
export type TAuditLogForAdmin = z.infer<typeof AuditLogForAdminSchema>;
