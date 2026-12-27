import { OwnerLegalAcceptancesSchema, WorkerLegalAcceptancesSchema, type TOwnerLegalAcceptances, type TWorkerLegalAcceptances } from '@/schemas/legal/legal.schemas';
import { AcceptOwnerLegalFormSchema, AcceptWorkerLegalFormSchema, type TAcceptOwnerLegalForm, type TAcceptWorkerLegalForm } from '@/schemas/legal/legal.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// --- Dueño ---

export const getOwnerLegalAcceptances = async (): Promise<TOwnerLegalAcceptances> => {
  const { data } = await api.get('/legal/owner/acceptances');

  const result = OwnerLegalAcceptancesSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /legal/owner/acceptances');

  return result.data;
};

export const acceptOwnerLegal = async (data: TAcceptOwnerLegalForm): Promise<TActionState> => {
  const parsed = AcceptOwnerLegalFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post('/legal/owner/accept', { acceptLegal: true });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /legal/owner/accept', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Trabajador ---

export const getWorkerLegalAcceptances = async (): Promise<TWorkerLegalAcceptances> => {
  const { data } = await api.get('/legal/worker/acceptances');

  const result = WorkerLegalAcceptancesSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /legal/worker/acceptances');

  return result.data;
};

export const acceptWorkerLegal = async (data: TAcceptWorkerLegalForm): Promise<TActionState> => {
  const parsed = AcceptWorkerLegalFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post('/legal/worker/accept', { acceptLegal: true });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /legal/worker/accept', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
