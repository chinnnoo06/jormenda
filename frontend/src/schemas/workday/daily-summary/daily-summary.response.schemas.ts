import { z } from 'zod';
import { WarningSchema } from '../../legal/warning/warning.schemas';
import { SummaryDaySchema } from './daily-summary.schemas';

const PayLineSchema = z.object({ amountCents: z.number() });

// GET /my-workday/summary: la semana de la empresa día por día, con sus topes, totales y avisos (solo horas).
export const WeekSummaryForWorkerResponseSchema = z.object({
  week: z.object({
    startDate: z.string(),
    endDate: z.string(),
    lengthDays: z.number(),
    isCurrent: z.boolean(),
    previousStartDate: z.string().nullable(),
    nextStartDate: z.string().nullable(),
  }),
  days: z.array(SummaryDaySchema),
  limits: z.object({
    weeklyOrdinaryMaxMinutes: z.number(),
    weeklyDoubleOvertimeMaxMinutes: z.number(),
    weeklyTripleOvertimeMaxMinutes: z.number(),
  }),
  totals: z.object({
    workedMinutes: z.number(),
    ordinaryMinutes: z.number(),
    doubleOvertimeMinutes: z.number(),
    tripleOvertimeMinutes: z.number(),
    restDayWorkedMinutes: z.number(),
  }),
  overtimeDays: z.number(),
  warnings: z.array(WarningSchema),
});

// GET /workers/:workerId/summary: lo mismo más el pago estimado (solo el dueño ve montos). Sin salario capturado, pay
// trae el salario, las líneas y el total en null.
export const WeekSummaryForOwnerResponseSchema = WeekSummaryForWorkerResponseSchema.extend({
  pay: z.object({
    dailySalaryCents: z.number().nullable(),
    lines: z
      .object({
        ordinary: PayLineSchema.extend({ days: z.number() }),
        rest: PayLineSchema.extend({ workedDays: z.number(), workdaysPerRestDay: z.number() }),
        doubleOvertime: PayLineSchema.extend({ minutes: z.number() }),
        tripleOvertime: PayLineSchema.extend({ minutes: z.number() }),
        restDayWorked: PayLineSchema.extend({ days: z.number() }),
        sundayPremium: PayLineSchema.extend({ days: z.number() }),
      })
      .nullable(),
    totalCents: z.number().nullable(),
    legend: z.string(),
  }),
});

export type TWeekSummaryForWorkerResponse = z.infer<typeof WeekSummaryForWorkerResponseSchema>;
export type TWeekSummaryForOwnerResponse = z.infer<typeof WeekSummaryForOwnerResponseSchema>;
export type TPayEstimate = TWeekSummaryForOwnerResponse['pay'];

// GET /workers/week-hours: horas de la plantilla en la semana en curso (solo días cerrados), por día y por persona,
// y el tope semanal de ordinarias (proporcional en una semana corta).
const TeamHoursSchema = z.object({
  ordinaryMinutes: z.number(),
  doubleOvertimeMinutes: z.number(),
  tripleOvertimeMinutes: z.number(),
  restDayWorkedMinutes: z.number(),
});

export const TeamWeekHoursResponseSchema = z.object({
  week: z.object({ startDate: z.string(), endDate: z.string(), lengthDays: z.number() }),
  weeklyOrdinaryMaxMinutes: z.number(),
  days: z.array(TeamHoursSchema.extend({ localDate: z.string() })),
  workers: z.array(
    TeamHoursSchema.extend({
      publicId: z.string(),
      fullName: z.string(),
    }),
  ),
});

export type TTeamHours = z.infer<typeof TeamHoursSchema>;
export type TTeamWeekHoursResponse = z.infer<typeof TeamWeekHoursResponseSchema>;
