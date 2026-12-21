import { z } from 'zod';

const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const;
const IMAGE_MAX_SIZE = 10 * 1024 * 1024;

export const ImageFileSchema = z
  .instanceof(File, { message: 'Campo obligatorio' })
  .refine((file) => IMAGE_TYPES.some((type) => type === file.type), { message: 'Solo JPG, PNG o WebP' })
  .refine((file) => file.size <= IMAGE_MAX_SIZE, { message: 'Cada imagen debe pesar 10 MB o menos' });

// Un solo correo: olvidé mi contraseña y reenviar la verificación.
export const EmailFormSchema = z.object({
  email: z.string().trim().min(1, 'El correo electrónico es obligatorio').max(160, 'Máximo 160 caracteres').pipe(z.email('El correo electrónico no es válido').toLowerCase()),
});

const INVALID_TOKEN_MESSAGE = 'El enlace no es válido o ya expiró';

// Token de los enlaces (invitación, verificación, restablecer, cambio de correo, activación): igual que los
// validate…TokenInput del backend. El mensaje es uno solo para todos (el del backend cambia por enlace).
export const TokenFormSchema = z
  .string()
  .trim()
  .min(1, INVALID_TOKEN_MESSAGE)
  .length(64, INVALID_TOKEN_MESSAGE)
  .regex(/^[0-9a-f]+$/i, INVALID_TOKEN_MESSAGE);

export type TEmailForm = z.infer<typeof EmailFormSchema>;
