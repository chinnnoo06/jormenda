import { z } from 'zod';
import { isValidDate } from '@/utils/dateOnly';

export const WORKER_REPORT_FORMATS = ['pdf', 'xlsx', 'csv'] as const;
export const WORKERS_REPORT_FORMATS = ['xlsx', 'csv'] as const;
export const MY_REPORT_FORMATS = ['pdf', 'csv'] as const;

export const WORKER_REPORT_MAX_DAYS = 92;
export const WORKERS_REPORT_MAX_DAYS = 31;
export const MAX_WORKERS_PER_REPORT = 100;

// Días entre dos fechas locales (como daysBetween del backend).
const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

const checkRange = (maxDays: number) => ({ from, to }: { from: string; to: string }, ctx: z.RefinementCtx) => {
  if (!isValidDate(from) || !isValidDate(to)) return;
  if (to < from) return ctx.addIssue({ code: 'custom', message: 'La fecha final no puede ser anterior a la inicial', path: ['to'] });
  if (daysBetween(from, to) >= maxDays) ctx.addIssue({ code: 'custom', message: `El periodo no puede ser mayor a ${maxDays} días`, path: ['to'] });
};

// Igual que validateGetWorkerReportQueryParams; workerId solo existe en el formulario (va en la URL).
export const WorkerReportFormSchema = z
  .object({
    workerId: z.string().min(1, 'Elige a un trabajador'),
    from: z.string().trim().min(1, 'La fecha inicial es obligatoria').refine(isValidDate, 'La fecha inicial no es válida'),
    to: z.string().trim().min(1, 'La fecha final es obligatoria').refine(isValidDate, 'La fecha final no es válida'),
    format: z.enum(WORKER_REPORT_FORMATS, { error: (issue) => (issue.input ? 'El formato debe ser PDF o Excel o CSV' : 'El formato es obligatorio') }),
  })
  .superRefine(checkRange(WORKER_REPORT_MAX_DAYS));

export type TWorkerReportForm = z.infer<typeof WorkerReportFormSchema>;

// Igual que validateGetMyReportQueryParams (el trabajador, su propio historial).
export const MyReportFormSchema = z
  .object({
    from: z.string().trim().min(1, 'La fecha inicial es obligatoria').refine(isValidDate, 'La fecha inicial no es válida'),
    to: z.string().trim().min(1, 'La fecha final es obligatoria').refine(isValidDate, 'La fecha final no es válida'),
    format: z.enum(MY_REPORT_FORMATS, { error: (issue) => (issue.input ? 'El formato debe ser PDF o CSV' : 'El formato es obligatorio') }),
  })
  .superRefine(checkRange(WORKER_REPORT_MAX_DAYS));

export type TMyReportForm = z.infer<typeof MyReportFormSchema>;

// Igual que validateGetWorkersReportQueryParams.
export const WorkersReportFormSchema = z
  .object({
    workerIds: z
      .array(z.string())
      .min(1, 'Elige al menos un trabajador')
      .max(MAX_WORKERS_PER_REPORT, `Elige de 1 a ${MAX_WORKERS_PER_REPORT} trabajadores`),
    from: z.string().trim().min(1, 'La fecha inicial es obligatoria').refine(isValidDate, 'La fecha inicial no es válida'),
    to: z.string().trim().min(1, 'La fecha final es obligatoria').refine(isValidDate, 'La fecha final no es válida'),
    format: z.enum(WORKERS_REPORT_FORMATS, { error: (issue) => (issue.input ? 'El formato debe ser Excel o CSV' : 'El formato es obligatorio') }),
  })
  .superRefine(checkRange(WORKERS_REPORT_MAX_DAYS));

export type TWorkersReportForm = z.infer<typeof WorkersReportFormSchema>;
