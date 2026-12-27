import { useEffect } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWorkerNotification } from '@/hooks/notification/useWorkerNotification';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';

// También con el servicio vencido: marcar como leídas no cambia sus registros.
export const MarkAllNotificationsReadButton = ({ unreadCount }: { unreadCount: number }) => {
  const { markAllAsRead } = useWorkerNotification();

  useEffect(() => {
    if (markAllAsRead.error) toast.error(markAllAsRead.error, { id: 'mark-all-notifications-read' });
  }, [markAllAsRead.error]);

  useEffect(() => {
    if (markAllAsRead.success) toast.success(markAllAsRead.success, { id: 'mark-all-notifications-read' });
  }, [markAllAsRead.success]);

  return (
    <ActionButton variant="outline" disabled={unreadCount === 0} loading={markAllAsRead.loading} onClick={markAllAsRead.handleMarkAllAsRead}>
      {markAllAsRead.loading ? 'Marcando…' : 'Marcar todas como leídas'}
      <HiOutlineCheck aria-hidden />
    </ActionButton>
  );
};
