import { Link } from 'react-router';
import type { TNotificationItem } from '@/types/dashboard/notification';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';

type TNotificationListProps = {
  notifications: TNotificationItem[];
  /** Al abrir una (la marca como leída). */
  onOpen?: (notification: TNotificationItem) => void;
};

const TONE = {
  // En hover el renglón ya es `surface`: el cuadro pasa a `card` para no perderse.
  neutral: 'bg-surface text-secondary group-hover:bg-card',
  warning: 'bg-warning/15 text-warning',
} as const;

// Lista de notificaciones (dueño y trabajador). Cada renglón lleva a su destino; las no leídas van en `font-medium` y con punto.
export const NotificationList = ({ notifications, onOpen }: TNotificationListProps) => (
  <ul className="flex flex-col divide-y divide-line">
    {notifications.map((notification) => {
      const content = (
        <>
          <span className={cn('grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300', TONE[notification.tone])}>
            <notification.icon className="size-4 lg:size-4.5" aria-hidden />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className={notification.read ? undefined : 'font-medium'}>{notification.title}</span>
            {notification.detail && <span className="text-secondary">{notification.detail}</span>}
            <span className="tabular-nums text-secondary">{notification.date}</span>
          </span>
          {!notification.read && (
            <span className="mt-2 size-2 shrink-0 rounded-full bg-brand">
              <span className="sr-only">Sin leer</span>
            </span>
          )}
        </>
      );
      const row = 'flex gap-4 px-4 py-4 text-left text-xs lg:px-6 lg:text-sm';

      return (
        <li key={notification.id}>
          {notification.href ? (
            <Link
              to={notification.href}
              onClick={() => onOpen?.(notification)}
              className={cn(row, 'group transition-colors duration-300 hover:bg-surface focus-visible:ring-inset', FOCUS_RING)}
            >
              {content}
            </Link>
          ) : (
            <div className={row}>{content}</div>
          )}
        </li>
      );
    })}
  </ul>
);
