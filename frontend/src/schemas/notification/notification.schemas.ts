import { z } from 'zod';
import { CORRECTION_KINDS, CORRECTION_STATUSES } from '../workday/correction/correction.schemas';
import { TIME_RECORD_TYPES } from '../workday/time-record/time-record.schemas';

// Igual que NotificationType del backend: las que le llegan al dueño (su cuenta y su empresa, y sus trabajadores).
// Filtro de la lista (?status=): sin él, todas.
export const NOTIFICATION_READ_STATUSES = ['unread', 'read'] as const;
export type TNotificationReadStatus = (typeof NOTIFICATION_READ_STATUSES)[number];

export const OWNER_NOTIFICATION_TYPES = [
  'company_approved',
  'company_rejected',
  'company_suspended',
  'company_reactivated',
  'service_expiring_soon',
  'service_grace',
  'service_expired',
  'trial_ended',
  'trial_locked',
  'legal_version_published',
  'correction_requested',
  'correction_disputed',
  'workday_auto_closed',
  'overtime_limit_exceeded',
] as const;

// Las que le llegan al trabajador (siempre solo en la app).
export const WORKER_NOTIFICATION_TYPES = ['workday_auto_closed', 'owner_correction', 'correction_resolved', 'incident_registered', 'incident_voided'] as const;

// Lo que usa cada tipo para su texto (reason, serviceEndDate, endsOn, graceEndsOn, localDate, weekStartDate, incidentType, startDate, endDate).
const NotificationDataSchema = z.record(z.string(), z.union([z.string(), z.number(), z.null()]));

const NotificationCorrectionSchema = z.object({
  publicId: z.string(),
  kind: z.enum(CORRECTION_KINDS),
  recordType: z.enum(TIME_RECORD_TYPES).nullable(),
  localDate: z.string(),
  status: z.enum(CORRECTION_STATUSES),
});

// Una notificación del dueño (GET /owner/notifications). El trabajador y la corrección, si el tipo los lleva.
export const NotificationForOwnerSchema = z.object({
  publicId: z.string(),
  type: z.enum(OWNER_NOTIFICATION_TYPES),
  data: NotificationDataSchema,
  readAt: z.string().datetime({ offset: true }).nullable(),
  createdAt: z.string().datetime({ offset: true }),
  worker: z.object({ publicId: z.string(), fullName: z.string() }).nullable(),
  correction: NotificationCorrectionSchema.nullable(),
});

// Una notificación del trabajador (GET /worker/notifications). Siempre suya: el trabajador no se necesita.
export const NotificationForWorkerSchema = z.object({
  publicId: z.string(),
  type: z.enum(WORKER_NOTIFICATION_TYPES),
  data: NotificationDataSchema,
  readAt: z.string().datetime({ offset: true }).nullable(),
  createdAt: z.string().datetime({ offset: true }),
  correction: NotificationCorrectionSchema.nullable(),
});

export type TNotificationForOwner = z.infer<typeof NotificationForOwnerSchema>;
export type TNotificationForWorker = z.infer<typeof NotificationForWorkerSchema>;
