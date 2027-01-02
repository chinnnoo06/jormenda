import { z } from 'zod';
import { BILLING_CYCLES } from '@/schemas/company/service-period/service-period.schemas';

// La calculadora de /precios. Mismas reglas que `validatePricingQuoteQueryParams`; los meses los pone el service
// (mensual 1, anual 12), así que el formulario solo pide lugares y ciclo.
export const PricingQuoteFormSchema = z.object({
  seats: z
    .number({ error: 'Escribe cuántos lugares necesitas' })
    .int('Los lugares deben ser un número entero mayor que 0')
    .min(1, 'Los lugares deben ser un número entero mayor que 0')
    .max(100000, 'Los lugares deben ser un número entero mayor que 0'),
  billingCycle: z.enum(BILLING_CYCLES, { error: (issue) => (issue.input ? 'El ciclo de pago no es válido' : 'El ciclo de pago es obligatorio') }),
});

export type TPricingQuoteForm = z.infer<typeof PricingQuoteFormSchema>;
