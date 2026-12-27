import {
  MyRecordsResponseSchema,
  TimeRecordsResponseSchema,
  TodayResponseSchema,
  WorkersTodayCountsSchema,
  WorkersTodayResponseSchema,
  WorkersTodayWarningsResponseSchema,
  type TMyRecordsResponse,
  type TTimeRecordsResponse,
  type TTodayResponse,
  type TWorkdayState,
  type TWorkersTodayCounts,
  type TWorkersTodayResponse,
  type TWorkersTodayWarningsResponse,
} from '@/schemas/workday/time-record/time-record.response.schemas';
import type { TTimeRecordType } from '@/schemas/workday/time-record/time-record.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// El rango (máximo 31 días) ya viene revisado de la página.
export const getWorkerRecords = async (workerId: string, from: string, to: string): Promise<TTimeRecordsResponse> => {
  const { data } = await api.get(`/workers/${workerId}/records`, { params: { from, to } });

  const result = TimeRecordsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/:workerId/records');

  return result.data;
};

// --- Trabajador ---

// Sus marcas por día (máximo 31 días), incluidas las anuladas, y desde qué fecha puede pedir una corrección. El rango
// ya viene revisado de la página.
export const getMyRecords = async (from: string, to: string): Promise<TMyRecordsResponse> => {
  const { data } = await api.get('/my-workday/records', { params: { from, to } });

  const result = MyRecordsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/records');

  return result.data;
};

export const getToday = async (): Promise<TTodayResponse> => {
  const { data } = await api.get('/my-workday/today');

  const result = TodayResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/today');

  return result.data;
};

export const getWorkersToday = async (cursor: number | null, search: string, state?: TWorkdayState): Promise<TWorkersTodayResponse> => {
  const { data } = await api.get('/workers/today', {
    params: {
      cursor: cursor ?? undefined,
      search: search.trim() || undefined,
      state,
    },
  });

  const result = WorkersTodayResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/today');

  return result.data;
};

export const getWorkersTodayCounts = async (): Promise<TWorkersTodayCounts> => {
  const { data } = await api.get('/workers/today/counts');

  const result = WorkersTodayCountsSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/today/counts');

  return result.data;
};

export const getWorkersTodayWarnings = async (): Promise<TWorkersTodayWarningsResponse> => {
  const { data } = await api.get('/workers/today/warnings');

  const result = WorkersTodayWarningsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/today/warnings');

  return result.data;
};

// El id lo genera el celular: si la petición se repite (red lenta, doble toque), el backend no duplica la marca.
// La hora que cuenta es la del servidor; deviceTime solo se guarda como dato.
export const createTimeRecord = async (type: TTimeRecordType): Promise<TActionState> => {
  try {
    const { data: json } = await api.post('/my-workday/records', { id: crypto.randomUUID(), type, deviceTime: new Date().toISOString() });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /my-workday/records', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
