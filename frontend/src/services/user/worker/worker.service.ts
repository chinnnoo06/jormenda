import { CreateWorkerResponseSchema, ResetWorkerAccessResponseSchema, UpdateWorkerResponseSchema, WorkersResponseSchema, type TWorkersResponse } from '@/schemas/user/worker/worker.response.schemas';
import { CreateWorkerFormSchema, DeactivateWorkerFormSchema, UpdateWorkerFormSchema, type TCreateWorkerForm, type TDeactivateWorkerForm, type TUpdateWorkerForm } from '@/schemas/user/worker/worker.form.schemas';
import { ImageFileSchema } from '@/schemas/common/common.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { WorkerForOwnerSchema, WorkerProfileSchema, type TWorkerForOwner, type TWorkerInList, type TWorkerProfile, type TWorkerStatusFilter } from '@/schemas/user/worker/worker.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, isNotFoundError, parseApiError } from '../../api';

// --- Trabajador ---

export const getWorkerProfile = async (): Promise<TWorkerProfile> => {
  const { data } = await api.get('/worker');

  const result = WorkerProfileSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /worker');

  return result.data;
};

// --- Dueño ---

export const getWorkers = async (cursor: number | null, search: string, filter?: TWorkerStatusFilter): Promise<TWorkersResponse> => {
  const isStatus = filter === 'inactive';

  const { data } = await api.get('/workers', {
    params: {
      cursor: cursor ?? undefined,
      search: search.trim() || undefined,
      status: isStatus ? filter : undefined,
      account: filter && !isStatus ? filter : undefined,
    },
  });

  const result = WorkersResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers');

  return result.data;
};

// «Todos los activos» de los reportes: recorre GET /workers?status=active página por página.
export const getAllActiveWorkers = async (): Promise<TWorkerInList[]> => {
  const workers: TWorkerInList[] = [];
  let cursor: number | null = null;

  do {
    const { data } = await api.get('/workers', { params: { cursor: cursor ?? undefined, status: 'active' } });

    const result = WorkersResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /workers');

    workers.push(...result.data.workers);
    cursor = result.data.hasMore ? result.data.nextCursor : null;
  } while (cursor !== null);

  return workers;
};

// null con 400 (publicId que no es UUID) o 404 (no existe o es de otra empresa): la página muestra el 404.
export const getWorker = async (workerId: string): Promise<TWorkerForOwner | null> => {
  try {
    const { data } = await api.get(`/workers/${workerId}`);

    const result = WorkerForOwnerSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /workers/:workerId');

    return result.data;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
};

export const createWorker = async (data: TCreateWorkerForm): Promise<TActionState & { link: string; warnings: string[] }> => {
  const parsed = CreateWorkerFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '', link: '', warnings: [] };

  const { workerAvatar, condition, ...fields } = parsed.data;

  // Los opcionales vacíos no se envían; la condición, solo si se eligió una.
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value) formData.append(key, value);
  });

  if (condition.type) {
    formData.append('condition[type]', condition.type);
    if (condition.type === 'lactation') formData.append('condition[modality]', condition.modality);
    formData.append('condition[startDate]', condition.startDate);
    if (condition.endDate) formData.append('condition[endDate]', condition.endDate);
  }

  if (workerAvatar) formData.append('workerAvatar', workerAvatar);

  try {
    const { data: json } = await api.post('/workers', formData);

    const result = CreateWorkerResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /workers', success: '', link: '', warnings: [] };

    return {
      error: '',
      success: result.data.message,
      link: `${window.location.origin}/activar-cuenta?token=${result.data.token}`,
      warnings: result.data.warnings.map((warning) => warning.message),
    };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code, link: '', warnings: [] };
  }
};

// Los opcionales vacíos se mandan como '' (el backend los guarda como null: así se borra un dato).
export const updateWorker = async (workerId: string, data: TUpdateWorkerForm): Promise<TActionState & { warnings: string[] }> => {
  const parsed = UpdateWorkerFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '', warnings: [] };

  try {
    const { data: json } = await api.patch(`/workers/${workerId}`, parsed.data);

    const result = UpdateWorkerResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /workers/:workerId', success: '', warnings: [] };

    return { error: '', success: result.data.message, warnings: result.data.warnings.map((warning) => warning.message) };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code, warnings: [] };
  }
};

export const updateWorkerAvatar = async (workerId: string, avatar: File): Promise<TActionState> => {
  const parsed = ImageFileSchema.safeParse(avatar);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Datos inválidos', success: '' };

  const formData = new FormData();
  formData.append('workerAvatar', parsed.data);

  try {
    const { data: json } = await api.patch(`/workers/${workerId}/avatar`, formData);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /workers/:workerId/avatar', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const deleteWorkerAvatar = async (workerId: string): Promise<TActionState> => {
  try {
    const { data: json } = await api.delete(`/workers/${workerId}/avatar`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de DELETE /workers/:workerId/avatar', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const deactivateWorker = async (workerId: string, data: TDeactivateWorkerForm): Promise<TActionState> => {
  const parsed = DeactivateWorkerFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/workers/${workerId}/deactivate`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /workers/:workerId/deactivate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const reactivateWorker = async (workerId: string): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/workers/${workerId}/reactivate`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /workers/:workerId/reactivate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const resetWorkerAccess = async (workerId: string): Promise<TActionState & { link: string }> => {
  try {
    const { data: json } = await api.post(`/workers/${workerId}/activation-link`);

    const result = ResetWorkerAccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /workers/:workerId/activation-link', success: '', link: '' };

    return { error: '', success: result.data.message, link: `${window.location.origin}/activar-cuenta?token=${result.data.token}` };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code, link: '' };
  }
};
