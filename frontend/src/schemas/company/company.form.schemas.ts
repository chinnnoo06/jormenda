import { z } from 'zod';
import { RegisterCompanyFormBaseSchema, refineRfc } from '../auth/auth.form.schemas';

// PATCH /api/company/resubmit: igual que validateResubmitCompanyInput del backend (los mismos campos y mensajes que el registro).
export const ResubmitCompanyFormSchema = RegisterCompanyFormBaseSchema.pick({
  personType: true,
  legalName: true,
  rfc: true,
  address: true,
  stateId: true,
}).superRefine(refineRfc);

export type TResubmitCompanyFormInput = z.input<typeof ResubmitCompanyFormSchema>;
export type TResubmitCompanyForm = z.infer<typeof ResubmitCompanyFormSchema>;

// Aprobar (PATCH /admin/companies/:companyId/approve): igual que validateApproveCompanyInput del backend.
// El plan y los meses vienen de un select: llegan como texto y el backend los convierte.
export const ApproveCompanyFormSchema = z.object({
  planId: z.string().min(1, 'El plan es obligatorio').regex(/^[1-9]\d*$/, 'El plan no es válido'),
  months: z
    .string()
    .min(1, 'Los meses son obligatorios')
    .refine((value) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 36, 'Los meses deben ser entre 1 y 36'),
  note: z.string().trim().max(500, 'La nota no puede pasar de 500 caracteres'),
});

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

export type TApproveCompanyForm = z.infer<typeof ApproveCompanyFormSchema>;
export type TRejectCompanyForm = z.infer<typeof RejectCompanyFormSchema>;
export type TSuspendCompanyForm = z.infer<typeof SuspendCompanyFormSchema>;
export type TUpdateCompanyLegalNameForm = z.infer<typeof UpdateCompanyLegalNameFormSchema>;
