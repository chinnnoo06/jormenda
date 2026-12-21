import { z } from 'zod';

export const SERVICE_PERIOD_TYPES = ['renewal', 'plan_change'] as const;

// POST /admin/companies/:companyId/service-periods: igual que validateCreateServicePeriodInput del backend.
// El plan y los meses vienen de un select: llegan como texto y el backend los convierte.
export const CreateServicePeriodFormSchema = z.object({
  type: z.string().min(1, 'El tipo de periodo es obligatorio').pipe(z.enum(SERVICE_PERIOD_TYPES, { error: 'El tipo de periodo no es válido' })),
  planId: z.string().min(1, 'El plan es obligatorio').regex(/^[1-9]\d*$/, 'El plan no es válido'),
  months: z
    .string()
    .min(1, 'Los meses son obligatorios')
    .refine((value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 36, 'Los meses deben ser entre 1 y 36'),
  note: z.string().trim().max(500, 'La nota no puede pasar de 500 caracteres'),
});

// PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/void
export const VoidServicePeriodFormSchema = z.object({
  reason: z.string().trim().min(1, 'El motivo de la anulación es obligatorio').max(1000, 'El motivo no puede pasar de 1000 caracteres'),
});

// PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/note (vacía = quitar la nota)
export const UpdateServicePeriodNoteFormSchema = z.object({
  note: z.string().trim().max(500, 'La nota no puede pasar de 500 caracteres'),
});

export type TCreateServicePeriodFormInput = z.input<typeof CreateServicePeriodFormSchema>;
export type TCreateServicePeriodForm = z.infer<typeof CreateServicePeriodFormSchema>;
export type TVoidServicePeriodForm = z.infer<typeof VoidServicePeriodFormSchema>;
export type TUpdateServicePeriodNoteForm = z.infer<typeof UpdateServicePeriodNoteFormSchema>;
