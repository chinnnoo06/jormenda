import { z } from 'zod';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { ImageFileSchema } from '../common/common.form.schemas';

export const LoginFormSchema = z.object({
  email: z.string().trim().min(1, 'El correo electrónico es obligatorio').max(160, 'Máximo 160 caracteres').pipe(z.email('El correo electrónico no es válido').toLowerCase()),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

export const LoginWorkerFormSchema = z.object({
  username: z.string().trim().min(1, 'El nombre de usuario es obligatorio').max(60, 'Máximo 60 caracteres').toLowerCase(),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

export const ResetPasswordFormSchema = z.object({
  password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] });

export const ActivateAccountFormSchema = z.object({
  password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
  confirmPassword: z.string(),
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad'),
}).refine((data) => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] });

// --- Registro de empresa (por pasos) ---

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];
const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

// Registro público: solo lo que se necesita para operar la prueba. Los datos legales se capturan al activar la cuenta.
export const RegisterCompanyFormSchema = z.object({
  tradeName: z.string().trim().min(1, 'El nombre de la empresa es obligatorio').max(120, 'El nombre de la empresa no puede pasar de 120 caracteres'),
  industryId: z.string().min(1, 'El giro es obligatorio').regex(/^[1-9]\d*$/, 'El giro no es válido'),
  stateId: z.string().min(1, 'El estado es obligatorio').regex(/^[1-9]\d*$/, 'El estado no es válido'),
  timeZone: z.enum(TIME_ZONE_VALUES, { error: (issue) => (issue.input ? 'La zona horaria no es válida' : 'La zona horaria es obligatoria') }),
  weekStartDay: z.enum(WEEK_DAY_VALUES, { error: (issue) => (issue.input ? 'El día de inicio de semana no es válido' : 'El día de inicio de semana es obligatorio') }),
  companyLogo: ImageFileSchema.optional(),
});

const RegisterOwnerFormBaseSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(120, 'El nombre no puede pasar de 120 caracteres'),
  email: z.string().trim().min(1, 'El correo electrónico es obligatorio').max(160, 'Máximo 160 caracteres').pipe(z.email('El correo electrónico no es válido').toLowerCase()),
  phone: z.string().trim().min(1, 'El teléfono es obligatorio').max(20, 'El teléfono no puede pasar de 20 caracteres').transform((phone) => phone.replace(/\s/g, '')).pipe(z.string().regex(/^\d{10}$/, 'El teléfono debe tener 10 dígitos')),
  password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
  ownerAvatar: ImageFileSchema.optional(),
});

export const RegisterOwnerFormSchema = RegisterOwnerFormBaseSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { message: 'Las contraseñas no coinciden', path: ['confirmPassword'] });

export const RegisterReviewFormSchema = z.object({
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad y los términos'),
});

export const RegisterFormSchema = z.object({
  company: RegisterCompanyFormSchema,
  owner: RegisterOwnerFormBaseSchema,
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad y los términos'),
});

export type TLoginForm = z.infer<typeof LoginFormSchema>;
export type TLoginWorkerForm = z.infer<typeof LoginWorkerFormSchema>;
export type TResetPasswordForm = z.infer<typeof ResetPasswordFormSchema>;
export type TActivateAccountForm = z.infer<typeof ActivateAccountFormSchema>;
export type TRegisterCompanyForm = z.infer<typeof RegisterCompanyFormSchema>;
export type TRegisterOwnerForm = z.infer<typeof RegisterOwnerFormSchema>;
export type TRegisterReviewForm = z.infer<typeof RegisterReviewFormSchema>;
export type TRegisterForm = z.infer<typeof RegisterFormSchema>;
