import { z } from 'zod';
import { TIME_RECORD_TYPES } from '../time-record/time-record.schemas';

// Igual que CorrectionKind, CorrectionSource y CorrectionStatus del backend.
export const CORRECTION_KINDS = ['change_time', 'add_record', 'add_workday', 'void_workday'] as const;
export const CORRECTION_SOURCES = ['worker_request', 'owner_correction'] as const;
export const CORRECTION_STATUSES = ['pending', 'approved', 'rejected', 'awaiting_response', 'accepted', 'disputed'] as const;
export const CORRECTION_RESPONSES = ['accept', 'dispute'] as const;

// Una corrección de la lista (GET /corrections). Las horas en su zona (timeZone); en add_workday, la salida en *EndTime.
export const CorrectionSchema = z.object({
  publicId: z.string(),
  kind: z.enum(CORRECTION_KINDS),
  source: z.enum(CORRECTION_SOURCES),
  status: z.enum(CORRECTION_STATUSES),
  recordType: z.enum(TIME_RECORD_TYPES).nullable(),
  localDate: z.string(),
  timeZone: z.string(),
  previousTime: z.string().datetime({ offset: true }).nullable(),
  requestedTime: z.string().datetime({ offset: true }).nullable(),
  appliedTime: z.string().datetime({ offset: true }).nullable(),
  requestedEndTime: z.string().datetime({ offset: true }).nullable(),
  appliedEndTime: z.string().datetime({ offset: true }).nullable(),
  note: z.string().nullable(),
  rejectionReason: z.string().nullable(),
  responseComment: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
  resolvedAt: z.string().datetime({ offset: true }).nullable(),
  respondedAt: z.string().datetime({ offset: true }).nullable(),
  reason: z.object({ name: z.string() }),
  worker: z.object({ publicId: z.string(), fullName: z.string() }),
});

export type TCorrectionKind = (typeof CORRECTION_KINDS)[number];
export type TCorrectionSource = (typeof CORRECTION_SOURCES)[number];
export type TCorrectionStatus = (typeof CORRECTION_STATUSES)[number];
export type TCorrectionResponse = (typeof CORRECTION_RESPONSES)[number];
export type TCorrection = z.infer<typeof CorrectionSchema>;
