import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { getWorkersToday } from '@/services/workday/time-record.service';
import type { TWorkdayState, TWorkerToday } from '@/schemas/workday/time-record/time-record.response.schemas';

const POLL_INTERVAL = 60 * 1000;

type TUseGetWorkersTodayParams = {
  search: string;
  state?: TWorkdayState;
};

// Tabla del panel «ahora»: 20 por página, como la lista de trabajadores. Con jornadas abiertas las horas cambian
// solas, así que se refresca cada minuto y al volver a la pestaña (como las notificaciones).
export const useGetWorkersToday = ({ search, state }: TUseGetWorkersTodayParams) => {
  const query = useInfiniteQuery({
    queryKey: ['workers', 'today', 'list', search, state],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getWorkersToday(pageParam, search, state),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });

  const workers: TWorkerToday[] = query.data?.pages.flatMap((page) => page.workers) ?? [];

  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    workers,
    totalCount,
  };
};
