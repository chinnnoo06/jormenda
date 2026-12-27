import { z } from 'zod';

const WeeklyCloseWorkerSchema = z.object({
  publicId: z.string(),
  employeeNumber: z.string().nullable(),
  fullName: z.string(),
  position: z.string(),
  avatar: z.string().nullable(),
  isActive: z.boolean(),
  workedDays: z.number(),
  restDayWorkedDays: z.number(),
  needsReviewDays: z.number(),
  ordinaryMinutes: z.number(),
  doubleOvertimeMinutes: z.number(),
  tripleOvertimeMinutes: z.number(),
  breakMinutes: z.number(),
  dailySalaryCents: z.number().nullable(),
  previousDailySalaryCents: z.number().nullable(),
  payTotalCents: z.number().nullable(),
});

const OvertimeTrendWeekSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  doubleOvertimeMinutes: z.number(),
  tripleOvertimeMinutes: z.number(),
});

// GET /workers/weekly-close: el resumen de la semana (de toda la plantilla con horas, no cambia con la búsqueda ni el
// filtro de la lista), la extra de las últimas 8 semanas y la leyenda del estimado.
export const WeeklyCloseResponseSchema = z.object({
  week: z.object({
    startDate: z.string(),
    endDate: z.string(),
    lengthDays: z.number(),
    isCurrent: z.boolean(),
    previousStartDate: z.string().nullable(),
    nextStartDate: z.string().nullable(),
  }),
  totals: z.object({
    workers: z.number(),
    capturedSalaries: z.number(),
    ordinaryMinutes: z.number(),
    doubleOvertimeMinutes: z.number(),
    tripleOvertimeMinutes: z.number(),
    breakMinutes: z.number(),
    payTotalCents: z.number(),
  }),
  overtimeTrend: z.array(OvertimeTrendWeekSchema),
  legend: z.string(),
});

// GET /workers/weekly-close/workers: quien tuvo horas en la semana (aunque ya esté de baja), su salario de esa semana,
// el anterior para prellenar y su pago estimado. Paginada, como la lista de trabajadores.
export const WeeklyCloseWorkersResponseSchema = z.object({
  workers: z.array(WeeklyCloseWorkerSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number(),
});

export type TWeeklyCloseResponse = z.infer<typeof WeeklyCloseResponseSchema>;
export type TWeeklyCloseWorkersResponse = z.infer<typeof WeeklyCloseWorkersResponseSchema>;
export type TWeeklyCloseWorker = z.infer<typeof WeeklyCloseWorkerSchema>;
export type TOvertimeTrendWeek = z.infer<typeof OvertimeTrendWeekSchema>;
