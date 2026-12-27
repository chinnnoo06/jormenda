import { z } from 'zod';

// Igual que TimeRecordType, TimeRecordOrigin y TimeRecordStatus del backend.
export const TIME_RECORD_TYPES = ['clock_in', 'break_start', 'break_end', 'clock_out'] as const;
export const TIME_RECORD_ORIGINS = ['normal', 'offline', 'worker_request', 'owner_correction', 'auto_close'] as const;
export const TIME_RECORD_STATUSES = ['ok', 'needs_review', 'disputed'] as const;

// Una marca. time = la hora corregida o, si no se corrigió, la del servidor; se muestra en su propia zona (timeZone).
export const TimeRecordSchema = z.object({
  id: z.string(),
  type: z.enum(TIME_RECORD_TYPES),
  time: z.string().datetime({ offset: true }),
  timeZone: z.string(),
  origin: z.enum(TIME_RECORD_ORIGINS),
  status: z.enum(TIME_RECORD_STATUSES),
  isCorrected: z.boolean(),
  isVoided: z.boolean(),
});

export type TTimeRecordType = (typeof TIME_RECORD_TYPES)[number];
export type TTimeRecordStatus = (typeof TIME_RECORD_STATUSES)[number];
export type TTimeRecord = z.infer<typeof TimeRecordSchema>;
