import { z } from 'zod';

// Cambio de correo con sesión (admin y dueño): igual que validateRequestEmailChangeInput del backend.
export const RequestEmailChangeFormSchema = z.object({
  email: z.string().trim().min(1, 'El correo electrónico es obligatorio').max(160, 'Máximo 160 caracteres').pipe(z.email('El correo electrónico no es válido').toLowerCase()),
  currentPassword: z.string().min(1, 'La contraseña actual es obligatoria'),
});

// Cambio de contraseña con sesión (admin y dueño): igual que validateChangePasswordInput del backend; la confirmación solo se revisa en el cliente.
export const ChangePasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, 'La contraseña actual es obligatoria'),
    password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] })
  .refine((data) => data.password !== data.currentPassword, { message: 'La contraseña nueva debe ser distinta de la actual', path: ['password'] });

export type TRequestEmailChangeForm = z.infer<typeof RequestEmailChangeFormSchema>;
export type TChangePasswordForm = z.infer<typeof ChangePasswordFormSchema>;
