import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TNotificationForWorker, TNotificationReadStatus } from '@/schemas/notification/notification.schemas';
import { getNotificationsForWorker } from '@/services/notification.service';

const POLL_INTERVAL = 60 * 1000;

// Más recientes primero, 20 por página; sin status, todas. Se refresca cada minuto y al volver a la pestaña, como el
// contador, para que las nuevas aparezcan sin recargar. La llave lleva 'list' para no chocar con ['notifications', '<rol>', 'unread-count'].
export const useGetNotificationsForWorker = ({ status }: { status?: TNotificationReadStatus }) => {
  const query = useInfiniteQuery({
    queryKey: ['notifications', 'worker', 'list', status],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getNotificationsForWorker(pageParam, status),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });

  const notifications: TNotificationForWorker[] = query.data?.pages.flatMap((page) => page.notifications) ?? [];

  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    notifications,
    totalCount,
  };
};
