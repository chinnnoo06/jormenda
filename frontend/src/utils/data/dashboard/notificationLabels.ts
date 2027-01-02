import type { TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import type { TNotificationReadStatus } from '@/schemas/notification/notification.schemas';

// Filtro de la lista de notificaciones (dueño y trabajador), en la URL como ?estado=.
export const NOTIFICATION_READ_STATUS_OPTIONS: TUrlFilterOption<TNotificationReadStatus>[] = [
  { value: 'unread', label: 'Sin leer', param: 'sin-leer' },
  { value: 'read', label: 'Leídas', param: 'leidas' },
];
