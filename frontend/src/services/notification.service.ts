import { NotificationsForOwnerResponseSchema, NotificationsForWorkerResponseSchema, UnreadCountResponseSchema, type TNotificationsForOwnerResponse, type TNotificationsForWorkerResponse } from '@/schemas/notification/notification.response.schemas';
import type { TNotificationReadStatus } from '@/schemas/notification/notification.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from './api';

// --- Dueño ---

export const getNotificationsForOwner = async (cursor: number | null, status?: TNotificationReadStatus): Promise<TNotificationsForOwnerResponse> => {
  const { data } = await api.get('/owner/notifications', { params: { cursor: cursor ?? undefined, status } });

  const result = NotificationsForOwnerResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /owner/notifications');

  return result.data;
};

export const getUnreadNotificationsCountForOwner = async (): Promise<number> => {
  const { data } = await api.get('/owner/notifications/unread-count');

  const result = UnreadCountResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /owner/notifications/unread-count');

  return result.data.unreadCount;
};

// Repetirla sobre una ya leída también responde 200.
export const markNotificationAsReadForOwner = async (notificationId: string): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/owner/notifications/${notificationId}/read`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner/notifications/:notificationId/read', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const markAllNotificationsAsReadForOwner = async (): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch('/owner/notifications/read-all');

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /owner/notifications/read-all', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Trabajador ---

export const getNotificationsForWorker = async (cursor: number | null, status?: TNotificationReadStatus): Promise<TNotificationsForWorkerResponse> => {
  const { data } = await api.get('/worker/notifications', { params: { cursor: cursor ?? undefined, status } });

  const result = NotificationsForWorkerResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /worker/notifications');

  return result.data;
};

export const getUnreadNotificationsCountForWorker = async (): Promise<number> => {
  const { data } = await api.get('/worker/notifications/unread-count');

  const result = UnreadCountResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /worker/notifications/unread-count');

  return result.data.unreadCount;
};

export const markNotificationAsReadForWorker = async (notificationId: string): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/worker/notifications/${notificationId}/read`);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /worker/notifications/:notificationId/read', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const markAllNotificationsAsReadForWorker = async (): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch('/worker/notifications/read-all');

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /worker/notifications/read-all', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
