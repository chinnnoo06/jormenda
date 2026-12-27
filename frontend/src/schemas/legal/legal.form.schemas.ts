import { z } from 'zod';

// El backend solo recibe acceptLegal: true; cada casilla es del frontend, para que el dueño acepte los dos documentos.
export const AcceptOwnerLegalFormSchema = z.object({
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad'),
  acceptTerms: z.boolean().refine((value) => value, 'Debes aceptar los términos y condiciones'),
});

export const AcceptWorkerLegalFormSchema = z.object({
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad'),
});

export type TAcceptOwnerLegalForm = z.infer<typeof AcceptOwnerLegalFormSchema>;
export type TAcceptWorkerLegalForm = z.infer<typeof AcceptWorkerLegalFormSchema>;
