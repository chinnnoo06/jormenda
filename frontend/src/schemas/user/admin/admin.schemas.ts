import { z } from 'zod';

// Admin (el autor de una invitación o de la validación de una empresa)
export const AdminSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
});

// GET /auth/admin/me: el admin con su último acceso (null si nunca ha iniciado sesión)
export const AdminSessionSchema = AdminSchema.extend({
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
});

export type TAdmin = z.infer<typeof AdminSchema>;
export type TAdminSession = z.infer<typeof AdminSessionSchema>;
