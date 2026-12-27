import { ImageFileSchema } from '@/schemas/common/common.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { UpdateOwnerProfileFormSchema, type TUpdateOwnerProfileForm } from '@/schemas/user/owner/owner.form.schemas';
import { OwnerProfileSchema, type TOwnerProfile } from '@/schemas/user/owner/owner.schemas';
import {
  ChangePasswordFormSchema,
  RequestEmailChangeFormSchema,
  type TChangePasswordForm,
  type TRequestEmailChangeForm,
} from '@/schemas/user/user.form.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../../api';

export const getOwnerProfile = async (): Promise<TOwnerProfile> => {
  const { data } = await api.get('/owner');

  const result = OwnerProfileSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /owner');

  return result.data;
};

export const updateOwnerProfile = async (data: TUpdateOwnerProfileForm): Promise<TActionState> => {
  const parsed = UpdateOwnerProfileFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/owner', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const updateOwnerAvatar = async (avatar: File): Promise<TActionState> => {
  const parsed = ImageFileSchema.safeParse(avatar);

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Datos inválidos', success: '' };
  }

  const formData = new FormData();
  formData.append('ownerAvatar', parsed.data);

  try {
    const { data: json } = await api.patch('/owner/avatar', formData);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner/avatar', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const deleteOwnerAvatar = async (): Promise<TActionState> => {
  try {
    const { data: json } = await api.delete('/owner/avatar');

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de DELETE /owner/avatar', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const requestOwnerEmailChange = async (data: TRequestEmailChangeForm): Promise<TActionState> => {
  const parsed = RequestEmailChangeFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/owner/email', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner/email', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const changeOwnerPassword = async (data: TChangePasswordForm): Promise<TActionState> => {
  const parsed = ChangePasswordFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.patch('/owner/password', {
      currentPassword: parsed.data.currentPassword,
      password: parsed.data.password,
    });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner/password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
