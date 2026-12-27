import { useEffect } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useOwnerNotification } from '@/hooks/notification/useOwnerNotification';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';

// También con el servicio vencido: marcar como leídas no cambia datos de la empresa.
export const MarkAllNotificationsReadButton = ({ unreadCount }: { unreadCount: number }) => {
  const { markAllAsRead } = useOwnerNotification();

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
