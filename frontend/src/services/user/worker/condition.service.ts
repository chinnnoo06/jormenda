import { WorkerConditionsResponseSchema, type TWorkerConditionsResponse } from '@/schemas/user/worker/condition/condition.response.schemas';
import { EndWorkerConditionFormSchema, WorkerConditionFormSchema, type TEndWorkerConditionForm, type TWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../../api';

export const getWorkerConditions = async (workerId: string): Promise<TWorkerConditionsResponse> => {
  const { data } = await api.get(`/workers/${workerId}/conditions`);

  const result = WorkerConditionsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/:workerId/conditions');

  return result.data;
};

// El embarazo no lleva modalidad; la fecha de fin vacía = sigue vigente.
const toConditionBody = ({ type, modality, startDate, endDate }: TWorkerConditionForm) => ({
  type,
  modality: type === 'lactation' ? modality : undefined,
  startDate,
  endDate,
});

const sendCondition = async (request: () => Promise<{ data: unknown }>, route: string): Promise<TActionState> => {
  try {
    const { data: json } = await request();

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: `Respuesta inesperada de ${route}`, success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const createWorkerCondition = async (workerId: string, data: TWorkerConditionForm): Promise<TActionState> => {
  const parsed = WorkerConditionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return sendCondition(() => api.post(`/workers/${workerId}/conditions`, toConditionBody(parsed.data)), 'POST /workers/:workerId/conditions');
};

export const updateCurrentWorkerCondition = async (workerId: string, data: TWorkerConditionForm): Promise<TActionState> => {
  const parsed = WorkerConditionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return sendCondition(() => api.patch(`/workers/${workerId}/conditions/current`, toConditionBody(parsed.data)), 'PATCH /workers/:workerId/conditions/current');
};

export const endWorkerCondition = async (workerId: string, data: TEndWorkerConditionForm): Promise<TActionState> => {
  const parsed = EndWorkerConditionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return sendCondition(() => api.patch(`/workers/${workerId}/conditions/end`, parsed.data), 'PATCH /workers/:workerId/conditions/end');
};
