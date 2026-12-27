import {
  MyReportFormSchema,
  WorkerReportFormSchema,
  WorkersReportFormSchema,
  type TMyReportForm,
  type TWorkerReportForm,
  type TWorkersReportForm,
} from '@/schemas/workday/report/report.form.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { saveBlob } from '@/utils/download';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// Un reporte largo tarda más que una petición normal.
const REPORT_TIMEOUT = 120_000;
const DOWNLOADED = 'Listo, descargamos el reporte.';

export const downloadWorkerReport = async (data: TWorkerReportForm): Promise<TActionState> => {
  const parsed = WorkerReportFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { workerId, from, to, format } = parsed.data;

  try {
    const response = await api.get(`/workers/${workerId}/report`, { params: { from, to, format }, responseType: 'blob', timeout: REPORT_TIMEOUT });
    saveBlob(response.data, response.headers['content-disposition'], `jornada-${from}-a-${to}.${format}`);

    return { error: '', success: DOWNLOADED };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const downloadWorkersReport = async (data: TWorkersReportForm): Promise<TActionState> => {
  const parsed = WorkersReportFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { workerIds, from, to, format } = parsed.data;

  try {
    const response = await api.get('/workers/report', {
      params: { workerIds: workerIds.join(','), from, to, format },
      responseType: 'blob',
      timeout: REPORT_TIMEOUT,
    });
    saveBlob(response.data, response.headers['content-disposition'], `jornada-trabajadores-${from}-a-${to}.${format}`);

    return { error: '', success: DOWNLOADED };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const downloadMyReport = async (data: TMyReportForm): Promise<TActionState> => {
  const parsed = MyReportFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { from, to, format } = parsed.data;

  try {
    const response = await api.get('/my-workday/report', { params: { from, to, format }, responseType: 'blob', timeout: REPORT_TIMEOUT });
    saveBlob(response.data, response.headers['content-disposition'], `mi-historial-${from}-a-${to}.${format}`);

    return { error: '', success: 'Listo, descargamos tu historial.' };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
