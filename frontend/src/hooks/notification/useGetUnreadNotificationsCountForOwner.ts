import { useQuery } from '@tanstack/react-query';
import { getUnreadNotificationsCountForOwner } from '@/services/notification.service';

const POLL_INTERVAL = 60 * 1000;

// El contador del menú: al abrir el panel, cada minuto y al volver a la pestaña (sin websockets).
export const useGetUnreadNotificationsCountForOwner = ({ enabled }: { enabled: boolean }) =>
  useQuery({
    queryKey: ['notifications', 'owner', 'unread-count'],
    queryFn: getUnreadNotificationsCountForOwner,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
    enabled,
  });
