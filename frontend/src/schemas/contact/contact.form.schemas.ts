import { z } from 'zod';
import { CONTACT_REASONS, CONTACT_SIZES } from '@/utils/data/landing/contact';

// El formulario de /contacto no va al backend: arma el mensaje de WhatsApp.
export const ContactFormSchema = z.object({
  name: z.string().trim().min(1, 'Escribe tu nombre').max(100, 'Máximo 100 caracteres'),
  reason: z.enum(CONTACT_REASONS, { error: 'Elige en qué te ayudamos' }),
  company: z.string().trim().max(120, 'Máximo 120 caracteres'),
  size: z.union([z.enum(CONTACT_SIZES), z.literal('')]),
  industry: z.string(),
  message: z.string().trim().max(1000, 'Máximo 1,000 caracteres'),
});

export type TContactFormInput = z.input<typeof ContactFormSchema>;
export type TContactForm = z.output<typeof ContactFormSchema>;
