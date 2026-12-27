import { z } from 'zod';
import { isValidDate } from '@/utils/dateOnly';

export const MAX_RECORDS_RANGE_DAYS = 31;

// Días entre dos fechas locales (como daysBetween del backend).
const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

// Igual que validateGetTimeRecordsQueryParams. Valida el filtro de Registros y también el ?desde=&hasta= de la URL.
export const RecordsRangeFormSchema = z
  .object({
    from: z.string().trim().min(1, 'La fecha inicial es obligatoria').refine(isValidDate, 'La fecha inicial no es válida'),
    to: z.string().trim().min(1, 'La fecha final es obligatoria').refine(isValidDate, 'La fecha final no es válida'),
  })
  .superRefine(({ from, to }, ctx) => {
    if (!isValidDate(from) || !isValidDate(to)) return;
    if (to < from) return ctx.addIssue({ code: 'custom', message: 'La fecha final no puede ser anterior a la inicial', path: ['to'] });
    if (daysBetween(from, to) >= MAX_RECORDS_RANGE_DAYS) {
      ctx.addIssue({ code: 'custom', message: `El rango no puede ser mayor a ${MAX_RECORDS_RANGE_DAYS} días`, path: ['to'] });
    }
  });

export type TRecordsRangeForm = z.infer<typeof RecordsRangeFormSchema>;
