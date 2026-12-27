import { isAxiosError } from 'axios';
import { z } from 'zod';
import { LoginFormSchema, LoginWorkerFormSchema, RegisterFormSchema, type TLoginForm, type TLoginWorkerForm, type TRegisterForm } from '@/schemas/auth/auth.form.schemas';
import { EmailFormSchema, TokenFormSchema } from '@/schemas/common/common.form.schemas';
import { WorkerActivationCheckResponseSchema, type TWorkerActivationCheckResponse } from '@/schemas/auth/auth.response.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { OwnerSessionSchema, type TOwnerSession } from '@/schemas/user/owner/owner.schemas';
import { WorkerSessionSchema, type TWorkerSession } from '@/schemas/user/worker/worker.schemas';
import { AdminSessionSchema, type TAdminSession } from '@/schemas/user/admin/admin.schemas';
import { api, isNoSessionError, parseApiError } from '../api';

const ActivateWorkerSchema = z.object({
  token: TokenFormSchema,
  password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
  acceptPrivacy: z.boolean().refine((value) => value, 'Debes aceptar el aviso de privacidad'),
});

const ResetPasswordSchema = z.object({
  token: TokenFormSchema,
  password: z.string().min(1, 'La contraseña es obligatoria').min(8, 'La contraseña debe tener entre 8 y 72 caracteres').max(72, 'La contraseña debe tener entre 8 y 72 caracteres'),
});

// --- Las tres cuentas ---

// Una sola cookie de sesión: el mismo endpoint cierra la del dueño, la del trabajador o la del admin.
export const logout = async (): Promise<TActionState> => {
  try {
    const { data: json } = await api.post('/auth/logout');

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/logout', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Dueño  ---

export const getOwnerMe = async (): Promise<TOwnerSession | null> => {
  try {
    const { data } = await api.get('/auth/owner/me');

    const result = OwnerSessionSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /auth/owner/me');

    return result.data;
  } catch (error) {
    if (isNoSessionError(error)) return null;
    throw error;
  }
};

export const loginOwner = async (data: TLoginForm): Promise<TActionState> => {
  const parsed = LoginFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/login', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/login', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const registerOwner = async (data: TRegisterForm): Promise<TActionState> => {
  const parsed = RegisterFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  const { token, company, owner, acceptPrivacy } = parsed.data;
  const { companyLogo, tradeName, ...companyFields } = company;
  const { ownerAvatar, ...ownerFields } = owner;

  const formData = new FormData();

  formData.append('token', token);
  formData.append('acceptPrivacy', String(acceptPrivacy));

  Object.entries(companyFields).forEach(([key, value]) => formData.append(`company[${key}]`, value));
  if (tradeName) formData.append('company[tradeName]', tradeName);
  Object.entries(ownerFields).forEach(([key, value]) => formData.append(`owner[${key}]`, value));

  if (companyLogo) formData.append('companyLogo', companyLogo);
  if (ownerAvatar) formData.append('ownerAvatar', ownerAvatar);

  try {
    const { data: json } = await api.post('/auth/owner/register', formData);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/register', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const verifyOwnerEmail = async (token: string): Promise<TActionState> => {
  const parsed = TokenFormSchema.safeParse(token);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/verify-email', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/verify-email', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const resendOwnerVerifyEmail = async (email: string): Promise<TActionState> => {
  const parsed = EmailFormSchema.safeParse({ email });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/resend-verify-email', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/resend-verify-email', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const forgotOwnerPassword = async (email: string): Promise<TActionState> => {
  const parsed = EmailFormSchema.safeParse({ email });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/forgot-password', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/forgot-password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const checkOwnerResetPasswordToken = async (token: string): Promise<boolean> => {
  const parsed = TokenFormSchema.safeParse(token);
  if (!parsed.success) return false;

  try {
    const { data } = await api.post('/auth/owner/reset-password/check', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de POST /auth/owner/reset-password/check');

    return true;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) return false;
    throw error;
  }
};

export const resetOwnerPassword = async (token: string, password: string): Promise<TActionState> => {
  const parsed = ResetPasswordSchema.safeParse({ token, password });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/reset-password', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/reset-password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const confirmOwnerEmailChange = async (token: string): Promise<TActionState> => {
  const parsed = TokenFormSchema.safeParse(token);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/owner/confirm-email-change', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/owner/confirm-email-change', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Trabajador ---

export const getWorkerMe = async (): Promise<TWorkerSession | null> => {
  try {
    const { data } = await api.get('/auth/worker/me');

    const result = WorkerSessionSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /auth/worker/me');

    return result.data;
  } catch (error) {
    if (isNoSessionError(error)) return null;
    throw error;
  }
};

export const loginWorker = async (data: TLoginWorkerForm): Promise<TActionState> => {
  const parsed = LoginWorkerFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/worker/login', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/worker/login', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export type TWorkerActivationCheck =
  | ({ status: 'valid' } & Pick<TWorkerActivationCheckResponse, 'fullName' | 'username' | 'companyName'>)
  | { status: 'invalid' }
  | { status: 'blocked' };

export const checkWorkerActivation = async (token: string): Promise<TWorkerActivationCheck> => {
  const parsed = TokenFormSchema.safeParse(token);
  if (!parsed.success) return { status: 'invalid' };

  try {
    const { data } = await api.post('/auth/worker/activation/check', { token: parsed.data });

    const result = WorkerActivationCheckResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de POST /auth/worker/activation/check');

    return { status: 'valid', fullName: result.data.fullName, username: result.data.username, companyName: result.data.companyName };
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) return { status: 'invalid' };
    if (isAxiosError(error) && error.response?.status === 403) return { status: 'blocked' };
    throw error;
  }
};

export const activateWorker = async (token: string, password: string, acceptPrivacy: boolean): Promise<TActionState> => {
  const parsed = ActivateWorkerSchema.safeParse({ token, password, acceptPrivacy });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/worker/activate', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/worker/activate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Administrador ---

export const getAdminMe = async (): Promise<TAdminSession | null> => {
  try {
    const { data } = await api.get('/auth/admin/me');

    const result = AdminSessionSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /auth/admin/me');

    return result.data;
  } catch (error) {
    if (isNoSessionError(error)) return null;
    throw error;
  }
};

export const loginAdmin = async (data: TLoginForm): Promise<TActionState> => {
  const parsed = LoginFormSchema.safeParse(data);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/admin/login', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/admin/login', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const forgotAdminPassword = async (email: string): Promise<TActionState> => {
  const parsed = EmailFormSchema.safeParse({ email });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/admin/forgot-password', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/admin/forgot-password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const checkAdminResetPasswordToken = async (token: string): Promise<boolean> => {
  const parsed = TokenFormSchema.safeParse(token);
  if (!parsed.success) return false;

  try {
    const { data } = await api.post('/auth/admin/reset-password/check', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de POST /auth/admin/reset-password/check');

    return true;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) return false;
    throw error;
  }
};

export const resetAdminPassword = async (token: string, password: string): Promise<TActionState> => {
  const parsed = ResetPasswordSchema.safeParse({ token, password });

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/admin/reset-password', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/admin/reset-password', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const confirmAdminEmailChange = async (token: string): Promise<TActionState> => {
  const parsed = TokenFormSchema.safeParse(token);

  if (!parsed.success) {
    return { error: 'Datos inválidos', success: '' };
  }

  try {
    const { data: json } = await api.post('/auth/admin/confirm-email-change', { token: parsed.data });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /auth/admin/confirm-email-change', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
