import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import {
  ChangeAdminPasswordFormSchema,
  RequestAdminEmailChangeFormSchema,
  type TChangeAdminPasswordForm,
  type TRequestAdminEmailChangeForm,
} from '@/schemas/user/admin/admin.form.schemas';
import type { TActionState } from '@/types/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../../api';

export const requestAdminEmailChange = async (data: TRequestAdminEmailChangeForm): Promise<TActionState> => {
  const parsed = RequestAdminEmailChangeFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/admin/account/email', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/account/email', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const changeAdminPassword = async (data: TChangeAdminPasswordForm): Promise<TActionState> => {
  const parsed = ChangeAdminPasswordFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/admin/account/password', {
      currentPassword: parsed.data.currentPassword,
      password: parsed.data.password,
    });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/account/password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
