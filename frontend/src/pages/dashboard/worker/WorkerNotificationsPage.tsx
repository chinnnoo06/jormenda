import { NotificationsCard } from '@/components/dashboard/notifications/NotificationsCard';
import { MarkAllNotificationsReadButton } from '@/components/dashboard/worker/notifications/MarkAllNotificationsReadButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { useUrlFilter } from '@/hooks/dashboard/useUrlFilter';
import { useGetNotificationsForWorker } from '@/hooks/notification/useGetNotificationsForWorker';
import { useGetUnreadNotificationsCountForWorker } from '@/hooks/notification/useGetUnreadNotificationsCountForWorker';
import { useWorkerNotification } from '@/hooks/notification/useWorkerNotification';
import { NOTIFICATION_READ_STATUS_OPTIONS } from '@/utils/data/dashboard/notificationLabels';
import { toWorkerNotificationItem } from '@/utils/dashboard/notification';

export const WorkerNotificationsPage = () => {
  const { value: status, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: NOTIFICATION_READ_STATUS_OPTIONS });
  const { notifications, totalCount, isPending, fetchStatus, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetNotificationsForWorker({ status });
  // La misma consulta (y caché) que el contador del menú: los dos números siempre coinciden.
  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountForWorker({ enabled: true });
  const { markAsRead } = useWorkerNotification();

  return (
    <>
      <PageHeading
        title="Notificaciones"
        description={
          <>
            Cambios a tus registros, respuestas a tus correcciones e incidencias que registró tu patrón.
            {unreadCount > 0 && (
              <>
                {' '}
                <Badge tone="primary">{unreadCount === 1 ? '1 sin leer' : `${unreadCount} sin leer`}</Badge>
              </>
            )}
          </>
        }
        actions={<MarkAllNotificationsReadButton unreadCount={unreadCount} />}
      />
      <PageContent>
        {isPending && fetchStatus === 'paused' ? (
          <OfflineUnavailable />
        ) : isPending ? (
          <TableSkeleton rows={5} columns={2} />
        ) : (
          <NotificationsCard
            notifications={notifications.map(toWorkerNotificationItem)}
            filter={filter}
            totalCount={totalCount}
            hasMore={hasNextPage}
            loadingMore={isFetchingNextPage}
            onLoadMore={() => fetchNextPage()}
            refreshing={isPlaceholderData}
            // Se marca al abrirla, sin avisar: la página cambia de inmediato y, si falla, sigue sin leer.
            onOpen={(notification) => !notification.read && markAsRead.handleMarkAsRead(notification.id)}
            emptyText="Aquí te avisamos cuando tu patrón corrija un registro, responda tus solicitudes o registre una incidencia."
          />
        )}
      </PageContent>
    </>
  );
};
