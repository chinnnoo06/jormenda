import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { AdminProfileSchema, type TAdminProfile } from '@/schemas/user/admin/admin.schemas';
import {
  ChangePasswordFormSchema,
  RequestEmailChangeFormSchema,
  type TChangePasswordForm,
  type TRequestEmailChangeForm,
} from '@/schemas/user/user.form.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../../api';

export const getAdminProfile = async (): Promise<TAdminProfile> => {
  const { data } = await api.get('/admin/account');

  const result = AdminProfileSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/account');

  return result.data;
};

export const requestAdminEmailChange = async (data: TRequestEmailChangeForm): Promise<TActionState> => {
  const parsed = RequestEmailChangeFormSchema.safeParse(data);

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

export const changeAdminPassword = async (data: TChangePasswordForm): Promise<TActionState> => {
  const parsed = ChangePasswordFormSchema.safeParse(data);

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
