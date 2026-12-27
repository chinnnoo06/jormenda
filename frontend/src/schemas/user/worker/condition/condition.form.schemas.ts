import { z } from 'zod';
import { isValidDate } from '@/utils/dateOnly';
import { LACTATION_MODALITIES, WORKER_CONDITION_TYPES } from './condition.schemas';

// Igual que validateWorkerConditionInput (registrar y corregir la vigente). «No puede ser futura» depende de la
// zona de la empresa: lo revisa el backend.
export const WorkerConditionFormSchema = z
  .object({
    type: z.enum(WORKER_CONDITION_TYPES, { error: (issue) => (issue.input ? 'La condición no es válida' : 'Indica si es embarazo o lactancia') }),
    modality: z.union([z.literal(''), z.enum(LACTATION_MODALITIES, { error: 'La modalidad de la lactancia no es válida' })]),
    startDate: z.string().trim().min(1, 'La fecha de inicio es obligatoria').refine(isValidDate, 'La fecha de inicio no es válida'),
    endDate: z.string().trim().refine((value) => !value || isValidDate(value), 'La fecha de fin no es válida'),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'lactation' && !data.modality) {
      ctx.addIssue({ code: 'custom', message: 'La modalidad de la lactancia es obligatoria', path: ['modality'] });
    }

    if (data.endDate && isValidDate(data.endDate) && data.endDate < data.startDate) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de fin no puede ser anterior a la de inicio', path: ['endDate'] });
    }
  });

// Igual que validateEndWorkerConditionInput.
export const EndWorkerConditionFormSchema = z.object({
  endDate: z.string().trim().min(1, 'La fecha de fin es obligatoria').refine(isValidDate, 'La fecha de fin no es válida'),
});

export type TWorkerConditionForm = z.infer<typeof WorkerConditionFormSchema>;
export type TEndWorkerConditionForm = z.infer<typeof EndWorkerConditionFormSchema>;
