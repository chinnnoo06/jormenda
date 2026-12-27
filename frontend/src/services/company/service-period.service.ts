import {
  CreateServicePeriodFormSchema,
  UpdateServicePeriodNoteFormSchema,
  VoidServicePeriodFormSchema,
  type TCreateServicePeriodForm,
  type TUpdateServicePeriodNoteForm,
  type TVoidServicePeriodForm,
} from '@/schemas/company/service-period/service-period.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

export const createServicePeriod = async (companyId: TCompanyForAdmin['id'], data: TCreateServicePeriodForm): Promise<TActionState> => {
  const parsed = CreateServicePeriodFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post(`/admin/companies/${companyId}/service-periods`, { ...parsed.data, note: parsed.data.note || undefined });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /admin/companies/:companyId/service-periods', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const voidServicePeriod = async (companyId: TCompanyForAdmin['id'], servicePeriodId: TServicePeriodForAdmin['id'], data: TVoidServicePeriodForm): Promise<TActionState> => {
  const parsed = VoidServicePeriodFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/service-periods/${servicePeriodId}/void`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/void', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const updateServicePeriodNote = async (companyId: TCompanyForAdmin['id'], servicePeriodId: TServicePeriodForAdmin['id'], data: TUpdateServicePeriodNoteForm): Promise<TActionState> => {
  const parsed = UpdateServicePeriodNoteFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/service-periods/${servicePeriodId}/note`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/note', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
