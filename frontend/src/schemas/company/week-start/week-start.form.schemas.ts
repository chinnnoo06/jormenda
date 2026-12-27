import { z } from 'zod';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';

const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

// PATCH /api/company/week-start: igual que validateUpdateWeekStartInput del backend.
export const UpdateWeekStartFormSchema = z.object({
  weekStartDay: z.enum(WEEK_DAY_VALUES, { error: (issue) => (issue.input ? 'El día de inicio de semana no es válido' : 'El día de inicio de semana es obligatorio') }),
});

export type TUpdateWeekStartForm = z.infer<typeof UpdateWeekStartFormSchema>;
