import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { NotificationList } from '@/components/dashboard/notifications/NotificationList';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { OWNER_NOTIFICATIONS } from '@/utils/data/notifications';

// /empresa/notificaciones
export const OwnerNotificationsPage = () => {
  const unread = OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length;

  return (
    <>
      <PageHeading title="Notificaciones" description={`${unread} sin leer`} actions={<ActionButton variant="outline">Marcar todas como leídas</ActionButton>} />
      <PageContent>
        <Card flush className="max-w-3xl">
          <NotificationList notifications={OWNER_NOTIFICATIONS} />
        </Card>
      </PageContent>
    </>
  );
};
