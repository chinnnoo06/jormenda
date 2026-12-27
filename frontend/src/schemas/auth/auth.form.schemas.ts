import { z } from 'zod';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { RFC_REGEX, isValidRfcDate } from '@/utils/rfc';
import { ImageFileSchema, TokenFormSchema } from '../common/common.form.schemas';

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

export const PERSON_TYPES = ['individual', 'legal_entity'] as const;
const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];
const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];

export const RegisterCompanyFormBaseSchema = z.object({
  personType: z.enum(PERSON_TYPES, { error: (issue) => (issue.input ? 'El tipo de persona no es válido' : 'El tipo de persona es obligatorio') }),
  legalName: z.string().trim().min(1, 'La razón social es obligatoria').max(200, 'La razón social no puede pasar de 200 caracteres'),
  tradeName: z.string().trim().max(120, 'El nombre comercial no puede pasar de 120 caracteres').optional(),
  rfc: z.string().trim().toUpperCase().min(1, 'El RFC es obligatorio').min(12, 'El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)').max(13, 'El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)'),
  industryId: z.string().min(1, 'El giro es obligatorio').regex(/^[1-9]\d*$/, 'El giro no es válido'),
  address: z.string().trim().min(1, 'El domicilio es obligatorio').max(250, 'El domicilio no puede pasar de 250 caracteres'),
  stateId: z.string().min(1, 'El estado es obligatorio').regex(/^[1-9]\d*$/, 'El estado no es válido'),
  timeZone: z.enum(TIME_ZONE_VALUES, { error: (issue) => (issue.input ? 'La zona horaria no es válida' : 'La zona horaria es obligatoria') }),
  weekStartDay: z.enum(WEEK_DAY_VALUES, { error: (issue) => (issue.input ? 'El día de inicio de semana no es válido' : 'El día de inicio de semana es obligatorio') }),
  companyLogo: ImageFileSchema.optional(),
});

// El RFC según el tipo de persona: mismo orden y mensajes que el backend (registro y reenvío a revisión).
export const refineRfc = (data: { personType: (typeof PERSON_TYPES)[number]; rfc: string }, ctx: z.RefinementCtx) => {
  if (!RFC_REGEX[data.personType].test(data.rfc)) {
    ctx.addIssue({ code: 'custom', message: 'El RFC no tiene un formato válido para el tipo de persona', path: ['rfc'] });
  } else if (!isValidRfcDate(data.rfc)) {
    ctx.addIssue({ code: 'custom', message: 'La fecha del RFC no es válida (revisa los 6 dígitos: año, mes y día)', path: ['rfc'] });
  }
};

export const RegisterCompanyFormSchema = RegisterCompanyFormBaseSchema.superRefine(refineRfc);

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
  token: TokenFormSchema,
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
