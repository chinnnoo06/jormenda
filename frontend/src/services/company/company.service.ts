import { CompanyForAdminSchema, CompanyForOwnerSchema, CompanyPlanSchema, type TCompanyForAdmin, type TCompanyForOwner, type TCompanyPlan } from '@/schemas/company/company.schemas';
import {
  ApproveCompanyFormSchema,
  RejectCompanyFormSchema,
  ResubmitCompanyFormSchema,
  SuspendCompanyFormSchema,
  UpdateCompanyFormSchema,
  UpdateCompanyLegalNameFormSchema,
  type TApproveCompanyForm,
  type TRejectCompanyForm,
  type TResubmitCompanyForm,
  type TSuspendCompanyForm,
  type TUpdateCompanyForm,
  type TUpdateCompanyLegalNameForm,
} from '@/schemas/company/company.form.schemas';
import { ImageFileSchema } from '@/schemas/common/common.form.schemas';
import { CompaniesResponseSchema, type TCompaniesResponse } from '@/schemas/company/company.response.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import type { TCompanyStatusFilter } from '@/schemas/company/company.schemas';
import { api, isAccountStateError, isNoSessionError, isNotFoundError, parseApiError } from '../api';

// --- Dueño ---

export const getCompanyForOwner = async (): Promise<TCompanyForOwner> => {
  const { data } = await api.get('/company');

  const result = CompanyForOwnerSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /company');

  return result.data;
};

export const getCompanyPlan = async (): Promise<TCompanyPlan> => {
  const { data } = await api.get('/company/plan');

  const result = CompanyPlanSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /company/plan');

  return result.data;
};

export const updateCompany = async (data: TUpdateCompanyForm): Promise<TActionState> => {
  const parsed = UpdateCompanyFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch('/company', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /company', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const updateCompanyLogo = async (logo: File): Promise<TActionState> => {
  const parsed = ImageFileSchema.safeParse(logo);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Datos inválidos', success: '' };

  const formData = new FormData();
  formData.append('companyLogo', parsed.data);

  try {
    const { data: json } = await api.patch('/company/logo', formData);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /company/logo', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const deleteCompanyLogo = async (): Promise<TActionState> => {
  try {
    const { data: json } = await api.delete('/company/logo');

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de DELETE /company/logo', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const resubmitCompany = async (data: TResubmitCompanyForm): Promise<TActionState> => {
  const parsed = ResubmitCompanyFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/company/resubmit', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /company/resubmit', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Admin ---

// Una página de la lista de empresas. El filtro es de validación (status) o de servicio (serviceStatus): el backend no deja mandar los dos.
export const getCompanies = async (cursor: number | null, search: string, filter?: TCompanyStatusFilter): Promise<TCompaniesResponse> => {
  const isValidation = filter === 'pending' || filter === 'rejected';

  const { data } = await api.get('/admin/companies', {
    params: {
      cursor: cursor ?? undefined,
      search: search.trim() || undefined,
      status: isValidation ? filter : undefined,
      serviceStatus: filter && !isValidation ? filter : undefined,
    },
  });

  const result = CompaniesResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/companies');

  return result.data;
};

// null si la empresa no existe (404) o el id no es válido (400): la página muestra el 404.
export const getCompanyForAdmin = async (companyId: string): Promise<TCompanyForAdmin | null> => {
  try {
    const { data } = await api.get(`/admin/companies/${companyId}`);

    const result = CompanyForAdminSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /admin/companies/:companyId');

    return result.data;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
};

export const approveCompany = async (companyId: TCompanyForAdmin['id'], data: TApproveCompanyForm): Promise<TActionState> => {
  const parsed = ApproveCompanyFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/approve`, { ...parsed.data, note: parsed.data.note || undefined });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/approve', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const rejectCompany = async (companyId: TCompanyForAdmin['id'], data: TRejectCompanyForm): Promise<TActionState> => {
  const parsed = RejectCompanyFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/reject`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/reject', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const suspendCompany = async (companyId: TCompanyForAdmin['id'], data: TSuspendCompanyForm): Promise<TActionState> => {
  const parsed = SuspendCompanyFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/suspend`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/suspend', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const reactivateCompany = async (companyId: TCompanyForAdmin['id']): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/reactivate`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/reactivate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const updateCompanyLegalName = async (companyId: TCompanyForAdmin['id'], data: TUpdateCompanyLegalNameForm): Promise<TActionState> => {
  const parsed = UpdateCompanyLegalNameFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/legal-name`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/legal-name', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
