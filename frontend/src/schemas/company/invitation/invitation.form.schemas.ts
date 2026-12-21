import { z } from 'zod';

// Igual que validateCreateInvitationInput del backend.
export const CreateInvitationFormSchema = z.object({
  recipientNote: z.string().trim().max(120, 'La nota no puede pasar de 120 caracteres'),
});

export type TCreateInvitationForm = z.infer<typeof CreateInvitationFormSchema>;
