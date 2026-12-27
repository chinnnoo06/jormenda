import { z } from 'zod';
import { LegalWarningSchema } from './warning.schemas';

export const RECORD_OBLIGATION_REASONS = ['industry', 'size'] as const;

export const LegalWarningsResponseSchema = z.object({
  disclaimer: z.string(),
  year: z.number().int(),
  limits: z.object({
    dailyOrdinaryMaxMinutes: z.object({ day: z.number().nonnegative(), mixed: z.number().nonnegative(), night: z.number().nonnegative() }),
    weeklyOrdinaryMaxMinutes: z.number().nonnegative(),
    weeklyDoubleOvertimeMaxMinutes: z.number().nonnegative(),
    weeklyTripleOvertimeMaxMinutes: z.number().nonnegative(),
    dailyOvertimeMaxMinutes: z.number().nonnegative(),
    dailyTotalMaxMinutes: z.number().nonnegative(),
    overtimeMaxDaysPerWeek: z.number().nonnegative(),
    workdaysPerRestDay: z.number().nonnegative(),
  }),
  rules: z.object({
    nightStartMinute: z.number().nonnegative(),
    nightEndMinute: z.number().nonnegative(),
    nightWorkdayMinMinutes: z.number().nonnegative(),
    doubleOvertimeMultiplier: z.number().nonnegative(),
    tripleOvertimeMultiplier: z.number().nonnegative(),
    sundayPremiumPercent: z.number().nonnegative(),
    restDayWorkedExtraSalaries: z.number().nonnegative(),
    paidBreakMaxMinutes: z.number().nonnegative(),
    paidBreakToleranceMinutes: z.number().nonnegative(),
    adultAge: z.number().nonnegative(),
    minorReducedDayMaxAge: z.number().nonnegative(),
    minorReducedDailyMaxMinutes: z.number().nonnegative(),
    minorNightStartMinute: z.number().nonnegative(),
    minorOvertimeMultiplier: z.number().nonnegative(),
    lactationDailyReductionMinutes: z.number().nonnegative(),
    correctionRequestDays: z.number().nonnegative(),
    overtimeWarningToleranceMinutes: z.number().nonnegative().nullable(),
  }),
  warnings: z.array(LegalWarningSchema),
  recordObligation: z.object({
    isRequired: z.boolean(),
    reason: z.enum(RECORD_OBLIGATION_REASONS),
    requiredFrom: z.string().nullable(),
    activeWorkers: z.number().nonnegative(),
    message: z.string(),
    legalSource: z.string().nullable(),
    note: z.string(),
  }),
});

export type TLegalWarningsResponse = z.infer<typeof LegalWarningsResponseSchema>;
