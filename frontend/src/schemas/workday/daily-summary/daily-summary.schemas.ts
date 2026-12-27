import { z } from 'zod';

// Igual que WorkdayKind del backend (tipo real del día, art. 60 LFT).
export const WORKDAY_KINDS = ['day', 'mixed', 'night'] as const;

// Un día de la semana. Todo en minutos; un día sin marcas llega con ceros y sin tipo.
export const SummaryDaySchema = z.object({
  localDate: z.string(),
  workedMinutes: z.number(),
  ordinaryMinutes: z.number(),
  doubleOvertimeMinutes: z.number(),
  tripleOvertimeMinutes: z.number(),
  breakMinutes: z.number(),
  paidBreakMinutes: z.number(),
  nightMinutes: z.number(),
  workdayKind: z.enum(WORKDAY_KINDS).nullable(),
  maxDailyMinutes: z.number().nullable(),
  isRestDayWorked: z.boolean(),
  needsReview: z.boolean(),
  isOpen: z.boolean(),
  incident: z.object({ publicId: z.string(), type: z.string() }).nullable(),
});

export type TWorkdayKind = (typeof WORKDAY_KINDS)[number];
export type TSummaryDay = z.infer<typeof SummaryDaySchema>;
