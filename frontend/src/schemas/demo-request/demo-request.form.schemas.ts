import { z } from 'zod';

const MAX_WORKERS = 100000;

// Igual que validateCreateDemoRequestInput: todo es obligatorio. El token del enlace, igual que validateViewDemoInput.
export const DemoRequestFormSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(120, 'El nombre no puede pasar de 120 caracteres'),
  email: z.string().trim().min(1, 'El correo electrónico es obligatorio').max(160, 'Máximo 160 caracteres').pipe(z.email('El correo electrónico no es válido').toLowerCase()),
  phone: z.string().transform((phone) => phone.replace(/\s/g, '')).pipe(z.string().min(1, 'El teléfono es obligatorio').regex(/^\d{10}$/, 'El teléfono debe tener 10 dígitos')),
  companyName: z.string().trim().min(1, 'El nombre de la empresa es obligatorio').max(120, 'El nombre de la empresa no puede pasar de 120 caracteres'),
  workersCount: z
    .string()
    .trim()
    .min(1, 'Escribe cuántas personas son')
    .regex(/^\d{1,6}$/, `Escribe un número entre 1 y ${MAX_WORKERS}`)
    .transform(Number)
    .refine((value) => value >= 1 && value <= MAX_WORKERS, `Escribe un número entre 1 y ${MAX_WORKERS}`),
  industryId: z.string().min(1, 'El giro es obligatorio').regex(/^[1-9]\d*$/, 'El giro no es válido').transform(Number),
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad'),
});

export type TDemoRequestFormInput = z.input<typeof DemoRequestFormSchema>;
export type TDemoRequestForm = z.output<typeof DemoRequestFormSchema>;

export const DemoTokenSchema = z.string().trim().regex(/^[0-9a-f]{64}$/i);
