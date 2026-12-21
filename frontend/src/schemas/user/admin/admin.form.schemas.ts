import { z } from 'zod';
import { LoginFormSchema, ResetPasswordFormSchema } from '../../auth/auth.form.schemas';

// Igual que validateRequestEmailChangeInput del backend.
export const RequestAdminEmailChangeFormSchema = z.object({
  email: LoginFormSchema.shape.email,
  currentPassword: z.string().min(1, 'La contraseña actual es obligatoria'),
});

// Igual que validateChangePasswordInput del backend; la confirmación solo se revisa en el cliente.
export const ChangeAdminPasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, 'La contraseña actual es obligatoria'),
    password: ResetPasswordFormSchema.shape.password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] })
  .refine((data) => data.password !== data.currentPassword, { message: 'La contraseña nueva debe ser distinta de la actual', path: ['password'] });

export type TRequestAdminEmailChangeForm = z.infer<typeof RequestAdminEmailChangeFormSchema>;
export type TChangeAdminPasswordForm = z.infer<typeof ChangeAdminPasswordFormSchema>;
