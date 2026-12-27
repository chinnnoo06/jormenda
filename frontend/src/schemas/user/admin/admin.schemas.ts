import { z } from 'zod';

// Admin (el autor de una invitación o de la validación de una empresa)
export const AdminSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
});

// GET /auth/admin/me: lo que necesita el layout
export const AdminSessionSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
});

// GET /admin/account: su perfil, con el correo pendiente de confirmar y su último acceso (null si nunca ha iniciado sesión)
export const AdminProfileSchema = z.object({
  name: z.string(),
  email: z.string(),
  pendingEmail: z.string().nullable(),
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
});

export type TAdminSession = z.infer<typeof AdminSessionSchema>;
export type TAdminProfile = z.infer<typeof AdminProfileSchema>;
