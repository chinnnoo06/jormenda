import { z } from 'zod';

// Igual que validateUpdateOwnerProfileInput del backend.
export const UpdateOwnerProfileFormSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(120, 'El nombre no puede pasar de 120 caracteres'),
  phone: z.string().trim().min(1, 'El teléfono es obligatorio').max(20, 'El teléfono no puede pasar de 20 caracteres').transform((phone) => phone.replace(/\s/g, '')).pipe(z.string().regex(/^\d{10}$/, 'El teléfono debe tener 10 dígitos')),
});

export type TUpdateOwnerProfileForm = z.infer<typeof UpdateOwnerProfileFormSchema>;
