import { UpdateWeekStartFormSchema, type TUpdateWeekStartForm } from '@/schemas/company/week-start/week-start.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// El mensaje del backend ya dice desde cuándo aplica (o que se canceló el cambio programado).
export const updateWeekStart = async (data: TUpdateWeekStartForm): Promise<TActionState> => {
  const parsed = UpdateWeekStartFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch('/company/week-start', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /company/week-start', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
