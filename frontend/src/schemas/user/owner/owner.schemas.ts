import { z } from 'zod';
import { OwnerCompanySessionSchema } from '../../company/company.schemas';

// GET /auth/owner/me
export const OwnerSessionSchema = z.object({
  fullName: z.string(),
  email: z.string(),
  avatar: z.string().nullable(),
  company: OwnerCompanySessionSchema,
  pendingLegal: z.boolean(),
});

// GET /owner: su perfil, con el teléfono y el correo pendiente de confirmar
export const OwnerProfileSchema = z.object({
  fullName: z.string(),
  email: z.string(),
  pendingEmail: z.string().nullable(),
  phone: z.string(),
  avatar: z.string().nullable(),
});

export type TOwnerSession = z.infer<typeof OwnerSessionSchema>;
export type TOwnerProfile = z.infer<typeof OwnerProfileSchema>;
