import { z } from 'zod';
import { BILLING_CYCLES, SERVICE_PERIOD_TYPES } from './service-period.schemas';

// POST /admin/companies/:companyId/service-periods (y /preview): igual que validateCreateServicePeriodInput del backend.
// En una ampliación, el ciclo y los meses salen del periodo vigente: no se validan ni se envían.
export const CreateServicePeriodFormSchema = z
  .object({
    type: z.enum(SERVICE_PERIOD_TYPES, { error: (issue) => (issue.input ? 'El tipo de periodo no es válido' : 'El tipo de periodo es obligatorio') }),
    seats: z
      .string()
      .min(1, 'Los lugares son obligatorios')
      .refine((value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100000, 'Los lugares deben ser un número entero mayor que 0'),
    billingCycle: z.enum(BILLING_CYCLES, { error: (issue) => (issue.input ? 'El ciclo de pago no es válido' : 'El ciclo de pago es obligatorio') }),
    months: z.string(),
    customMonthlyPrice: z
      .string()
      .trim()
      .refine((value) => !value || /^\d{1,9}(\.\d{1,2})?$/.test(value), 'El precio mensual no es válido (máximo 2 decimales)')
      .refine((value) => !value || Number(value) > 0, 'El precio mensual debe ser mayor que 0'),
    isComplimentary: z.boolean(),
    paymentReference: z.string().trim().max(120, 'La referencia del pago no puede pasar de 120 caracteres'),
    note: z.string().trim().max(500, 'La nota no puede pasar de 500 caracteres'),
  })
  .superRefine((data, ctx) => {
    if (data.isComplimentary && !data.note) {
      ctx.addIssue({ code: 'custom', path: ['note'], message: 'En una cortesía la nota es obligatoria: anota por qué no tiene costo' });
    }
    if (data.type !== 'renewal') return;
    if (!data.months) return ctx.addIssue({ code: 'custom', path: ['months'], message: 'Los meses son obligatorios' });
    if (!/^\d+$/.test(data.months) || Number(data.months) < 1 || Number(data.months) > 36) {
      return ctx.addIssue({ code: 'custom', path: ['months'], message: 'Los meses deben ser entre 1 y 36' });
    }
    if (data.billingCycle === 'annual' && Number(data.months) % 12 !== 0) {
      ctx.addIssue({ code: 'custom', path: ['months'], message: 'El pago anual es de 12, 24 o 36 meses' });
    }
  });

// POST /company/plan/quote (dueño): igual que validateOwnerPlanQuoteInput del backend (lo mismo que elige el admin, sin cortesía, referencia ni nota).
export const OwnerPlanQuoteFormSchema = z
  .object({
    type: z.enum(SERVICE_PERIOD_TYPES, { error: (issue) => (issue.input ? 'El tipo de periodo no es válido' : 'El tipo de periodo es obligatorio') }),
    seats: z
      .string()
      .min(1, 'Los lugares son obligatorios')
      .refine((value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100000, 'Los lugares deben ser un número entero mayor que 0'),
    billingCycle: z.enum(BILLING_CYCLES, { error: (issue) => (issue.input ? 'El ciclo de pago no es válido' : 'El ciclo de pago es obligatorio') }),
    months: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.type !== 'renewal') return;
    if (!data.months) return ctx.addIssue({ code: 'custom', path: ['months'], message: 'Los meses son obligatorios' });
    if (!/^\d+$/.test(data.months) || Number(data.months) < 1 || Number(data.months) > 36) {
      return ctx.addIssue({ code: 'custom', path: ['months'], message: 'Los meses deben ser entre 1 y 36' });
    }
    if (data.billingCycle === 'annual' && Number(data.months) % 12 !== 0) {
      ctx.addIssue({ code: 'custom', path: ['months'], message: 'El pago anual es de 12, 24 o 36 meses' });
    }
  });

// PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/void
export const VoidServicePeriodFormSchema = z.object({
  reason: z.string().trim().min(1, 'El motivo de la anulación es obligatorio').max(1000, 'El motivo no puede pasar de 1000 caracteres'),
});

// PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/note (vacía = quitar la nota)
export const UpdateServicePeriodNoteFormSchema = z.object({
  note: z.string().trim().max(500, 'La nota no puede pasar de 500 caracteres'),
});

export type TCreateServicePeriodForm = z.infer<typeof CreateServicePeriodFormSchema>;
export type TOwnerPlanQuoteForm = z.infer<typeof OwnerPlanQuoteFormSchema>;
export type TVoidServicePeriodForm = z.infer<typeof VoidServicePeriodFormSchema>;
export type TUpdateServicePeriodNoteForm = z.infer<typeof UpdateServicePeriodNoteFormSchema>;
