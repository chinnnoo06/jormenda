import { z } from 'zod';
import { WarningSchema } from '../../legal/warning/warning.schemas';
import { WORKDAY_KINDS } from '../daily-summary/daily-summary.schemas';
import { TIME_RECORD_TYPES, TimeRecordSchema } from './time-record.schemas';

// GET /workers/:workerId/records: solo los días con marcas (incluidas las anuladas), del más antiguo al más reciente.
export const TimeRecordsResponseSchema = z.object({
  from: z.string(),
  to: z.string(),
  days: z.array(z.object({ localDate: z.string(), records: z.array(TimeRecordSchema) })),
});

export type TTimeRecordsResponse = z.infer<typeof TimeRecordsResponseSchema>;
export type TTimeRecordsDay = TTimeRecordsResponse['days'][number];

// GET /my-workday/records: las del trabajador llevan desde qué fecha (de su empresa) todavía puede pedir una corrección
// y, en cada marca, si ya tiene una solicitud de cambio pendiente.
export const MyRecordsResponseSchema = TimeRecordsResponseSchema.extend({
  days: z.array(
    z.object({ localDate: z.string(), records: z.array(TimeRecordSchema.extend({ hasPendingRequest: z.boolean() })) }),
  ),
  correctionRequestDays: z.number(),
  correctionRequestFrom: z.string(),
});

export type TMyRecordsResponse = z.infer<typeof MyRecordsResponseSchema>;

// Igual que TWorkdayState del backend: sin jornada abierta, trabajando o en descanso.
export const WORKDAY_STATES = ['none', 'working', 'on_break'] as const;

// GET /my-workday/today: la jornada abierta (o la de hoy), las marcas que puede hacer, sus horas, la semana y sus avisos.
export const TodayResponseSchema = z.object({
  state: z.enum(WORKDAY_STATES),
  allowedActions: z.array(z.enum(TIME_RECORD_TYPES)),
  localDate: z.string(),
  records: z.array(TimeRecordSchema),
  workedMinutes: z.number(),
  breakMinutes: z.number(),
  paidBreakMinutes: z.number(),
  paidBreakMaxMinutes: z.number(),
  nightMinutes: z.number(),
  workdayKind: z.enum(WORKDAY_KINDS).nullable(),
  maxDailyMinutes: z.number().nullable(),
  // Con la jornada abierta, el tipo en que caería si sigue trabajando (el mismo de los avisos); cerrada, el real.
  projectedWorkdayKind: z.enum(WORKDAY_KINDS).nullable(),
  projectedMaxDailyMinutes: z.number().nullable(),
  ordinaryMinutes: z.number(),
  doubleOvertimeMinutes: z.number(),
  tripleOvertimeMinutes: z.number(),
  isRestDayWorked: z.boolean(),
  week: z.object({
    startDate: z.string(),
    endDate: z.string(),
    lengthDays: z.number(),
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
  }),
  warnings: z.array(WarningSchema),
  serverNow: z.string().datetime({ offset: true }),
});

export type TWorkdayState = (typeof WORKDAY_STATES)[number];
export type TTodayResponse = z.infer<typeof TodayResponseSchema>;

// GET /workers/today: la tabla del panel «ahora» del dueño, paginada como la lista de trabajadores. Por cada activo, su
// estado, la jornada abierta (o la de hoy) con lo trabajado contra su límite del día y cuántos avisos tiene.
export const WorkersTodayResponseSchema = z.object({
  serverNow: z.string().datetime({ offset: true }),
  workers: z.array(
    z.object({
      publicId: z.string(),
      employeeNumber: z.string().nullable(),
      fullName: z.string(),
      avatar: z.string().nullable(),
      state: z.enum(WORKDAY_STATES),
      since: z.string().datetime({ offset: true }).nullable(),
      timeZone: z.string(),
      localDate: z.string(),
      workedMinutes: z.number(),
      breakMinutes: z.number(),
      maxDailyMinutes: z.number(),
      warningsCount: z.number().nonnegative(),
    }),
  ),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TWorkersTodayResponse = z.infer<typeof WorkersTodayResponseSchema>;
export type TWorkerToday = TWorkersTodayResponse['workers'][number];

// GET /workers/today/counts: las cifras de arriba, de todos los activos.
export const WorkersTodayCountsSchema = z.object({
  activeCount: z.number().nonnegative(),
  working: z.number().nonnegative(),
  onBreak: z.number().nonnegative(),
  off: z.number().nonnegative(),
});

export type TWorkersTodayCounts = z.infer<typeof WorkersTodayCountsSchema>;

// GET /workers/today/warnings: todos los avisos de hoy, con quién (los críticos primero), sin paginar.
export const WorkersTodayWarningsResponseSchema = z.object({
  warnings: z.array(WarningSchema.extend({ worker: z.object({ publicId: z.string(), fullName: z.string() }) })),
});

export type TWorkersTodayWarningsResponse = z.infer<typeof WorkersTodayWarningsResponseSchema>;
export type TWorkerTodayWarning = TWorkersTodayWarningsResponse['warnings'][number];
