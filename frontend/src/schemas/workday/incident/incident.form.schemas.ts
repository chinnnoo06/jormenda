import { z } from 'zod';
import { isValidDate } from '@/utils/dateOnly';

const MAX_INCIDENT_DAYS = 366;

const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

// Igual que validateCreateIncidentInput. Que quede dentro de su alta y baja y no se encime lo revisa el backend.
export const CreateIncidentFormSchema = z
  .object({
    incidentTypeId: z.string().min(1, 'El tipo de incidencia es obligatorio'),
    startDate: z.string().trim().min(1, 'La fecha de inicio es obligatoria').refine(isValidDate, 'La fecha de inicio no es válida'),
    endDate: z.string().trim().min(1, 'La fecha de fin es obligatoria').refine(isValidDate, 'La fecha de fin no es válida'),
    note: z.string().trim().max(500, 'Máximo 500 caracteres'),
  })
  .superRefine((data, ctx) => {
    if (!isValidDate(data.startDate) || !isValidDate(data.endDate)) return;

    if (data.endDate < data.startDate) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de fin no puede ser anterior a la de inicio', path: ['endDate'] });
    } else if (daysBetween(data.startDate, data.endDate) >= MAX_INCIDENT_DAYS) {
      ctx.addIssue({ code: 'custom', message: `Una incidencia no puede durar más de ${MAX_INCIDENT_DAYS} días`, path: ['endDate'] });
    }
  });

// Igual que validateVoidIncidentInput.
export const VoidIncidentFormSchema = z.object({
  reason: z.string().trim().min(1, 'El motivo de la anulación es obligatorio').max(1000, 'Máximo 1000 caracteres'),
});

export type TCreateIncidentForm = z.infer<typeof CreateIncidentFormSchema>;
export type TVoidIncidentForm = z.infer<typeof VoidIncidentFormSchema>;
