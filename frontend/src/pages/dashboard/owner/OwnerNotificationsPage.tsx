import { NotificationsCard } from '@/components/dashboard/notifications/NotificationsCard';
import { MarkAllNotificationsReadButton } from '@/components/dashboard/owner/notifications/MarkAllNotificationsReadButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useUrlFilter } from '@/hooks/dashboard/useUrlFilter';
import { useGetNotificationsForOwner } from '@/hooks/notification/useGetNotificationsForOwner';
import { useGetUnreadNotificationsCountForOwner } from '@/hooks/notification/useGetUnreadNotificationsCountForOwner';
import { useOwnerNotification } from '@/hooks/notification/useOwnerNotification';
import { NOTIFICATION_READ_STATUS_OPTIONS } from '@/utils/data/dashboard/notificationLabels';
import { toOwnerNotificationItem } from '@/utils/dashboard/notification';

export const OwnerNotificationsPage = () => {
  const { value: status, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: NOTIFICATION_READ_STATUS_OPTIONS });
  const { notifications, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetNotificationsForOwner({ status });
  // La misma consulta (y caché) que el contador del menú: los dos números siempre coinciden.
  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountForOwner({ enabled: true });
  const { markAsRead } = useOwnerNotification();

  return (
    <>
      <PageHeading
        title="Notificaciones"
        description={
          <>
            Correcciones de tu equipo, jornadas que se cerraron solas y avisos de tu empresa y tu servicio.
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
        {isPending ? (
          <TableSkeleton rows={5} columns={2} />
        ) : (
          <NotificationsCard
            notifications={notifications.map(toOwnerNotificationItem)}
            filter={filter}
            totalCount={totalCount}
            hasMore={hasNextPage}
            loadingMore={isFetchingNextPage}
            onLoadMore={() => fetchNextPage()}
            refreshing={isPlaceholderData}
            // Se marca al abrirla, sin avisar: la página cambia de inmediato y, si falla, sigue sin leer.
            onOpen={(notification) => !notification.read && markAsRead.handleMarkAsRead(notification.id)}
            emptyText="Aquí te avisamos de las correcciones de tu equipo, las jornadas que se cerraron solas y tu servicio."
          />
        )}
      </PageContent>
    </>
  );
};
