import { z } from 'zod';
import { NotificationForOwnerSchema, NotificationForWorkerSchema } from './notification.schemas';

// GET /owner/notifications: una página (cursor = id de la última) y el total del filtro. Las no leídas, en unread-count.
export const NotificationsForOwnerResponseSchema = z.object({
  notifications: z.array(NotificationForOwnerSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

// GET /worker/notifications
export const NotificationsForWorkerResponseSchema = z.object({
  notifications: z.array(NotificationForWorkerSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

// GET /owner/notifications/unread-count y /worker/notifications/unread-count
export const UnreadCountResponseSchema = z.object({
  unreadCount: z.number().nonnegative(),
});

export type TNotificationsForOwnerResponse = z.infer<typeof NotificationsForOwnerResponseSchema>;
export type TNotificationsForWorkerResponse = z.infer<typeof NotificationsForWorkerResponseSchema>;
