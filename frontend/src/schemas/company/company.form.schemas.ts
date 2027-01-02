import { z } from 'zod';
import { MEXICO_TIME_ZONES } from '@/utils/data/dashboard/formOptions';
import { RFC_REGEX, isValidRfcDate } from '@/utils/rfc';
import { PERSON_TYPES } from './company.schemas';

// PATCH /api/company/submit (activar la cuenta o reenviarla tras un rechazo): igual que validateSubmitCompanyInput del backend.
export const SubmitCompanyFormSchema = z
  .object({
    personType: z.enum(PERSON_TYPES, { error: (issue) => (issue.input ? 'El tipo de persona no es válido' : 'El tipo de persona es obligatorio') }),
    legalName: z.string().trim().min(1, 'La razón social es obligatoria').max(200, 'La razón social no puede pasar de 200 caracteres'),
    rfc: z.string().trim().toUpperCase().min(1, 'El RFC es obligatorio').min(12, 'El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)').max(13, 'El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)'),
    address: z.string().trim().min(1, 'El domicilio es obligatorio').max(250, 'El domicilio no puede pasar de 250 caracteres'),
    stateId: z.string().min(1, 'El estado es obligatorio').regex(/^[1-9]\d*$/, 'El estado no es válido'),
  })
  .superRefine((data, ctx) => {
    if (!RFC_REGEX[data.personType].test(data.rfc)) {
      ctx.addIssue({ code: 'custom', message: 'El RFC no tiene un formato válido para el tipo de persona', path: ['rfc'] });
    } else if (!isValidRfcDate(data.rfc)) {
      ctx.addIssue({ code: 'custom', message: 'La fecha del RFC no es válida (revisa los 6 dígitos: año, mes y día)', path: ['rfc'] });
    }
  });

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];

// PATCH /api/company: igual que validateUpdateCompanyInput del backend. Los datos legales no se editan aquí. El domicilio solo lo manda
// una empresa aprobada (antes se captura al activar la cuenta); vacío no pasa: el backend lo pide para una aprobada.
export const UpdateCompanyFormSchema = z.object({
  tradeName: z.string().trim().min(1, 'El nombre de la empresa es obligatorio').max(120, 'El nombre de la empresa no puede pasar de 120 caracteres'),
  industryId: z.string().min(1, 'El giro es obligatorio').regex(/^[1-9]\d*$/, 'El giro no es válido'),
  address: z.string().trim().max(250, 'El domicilio no puede pasar de 250 caracteres'),
  stateId: z.string().min(1, 'El estado es obligatorio').regex(/^[1-9]\d*$/, 'El estado no es válido'),
  timeZone: z.enum(TIME_ZONE_VALUES, { error: (issue) => (issue.input ? 'La zona horaria no es válida' : 'La zona horaria es obligatoria') }),
});

export type TUpdateCompanyForm = z.infer<typeof UpdateCompanyFormSchema>;

export type TSubmitCompanyForm = z.infer<typeof SubmitCompanyFormSchema>;

// PATCH /admin/companies/:companyId/reject
export const RejectCompanyFormSchema = z.object({
  reason: z.string().trim().min(1, 'El motivo del rechazo es obligatorio').max(1000, 'El motivo no puede pasar de 1000 caracteres'),
});

// PATCH /admin/companies/:companyId/suspend
export const SuspendCompanyFormSchema = z.object({
  reason: z.string().trim().min(1, 'El motivo de la suspensión es obligatorio').max(1000, 'El motivo no puede pasar de 1000 caracteres'),
});

// PATCH /admin/companies/:companyId/legal-name
export const UpdateCompanyLegalNameFormSchema = z.object({
  legalName: z.string().trim().min(1, 'La razón social es obligatoria').max(200, 'La razón social no puede pasar de 200 caracteres'),
  reason: z.string().trim().min(1, 'El motivo del cambio es obligatorio').max(1000, 'El motivo no puede pasar de 1000 caracteres'),
});

export type TRejectCompanyForm = z.infer<typeof RejectCompanyFormSchema>;
export type TSuspendCompanyForm = z.infer<typeof SuspendCompanyFormSchema>;
export type TUpdateCompanyLegalNameForm = z.infer<typeof UpdateCompanyLegalNameFormSchema>;
