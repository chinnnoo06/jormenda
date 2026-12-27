import { useInfiniteQuery } from '@tanstack/react-query';
import { getWeeklyCloseWorkers } from '@/services/workday/weekly-salary.service';
import type { TWeeklyCloseWorker } from '@/schemas/workday/weekly-salary/weekly-salary.response.schemas';

type TUseGetWeeklyCloseWorkersParams = {
  weekStart?: string;
  search: string;
  salary?: 'missing';
};

// Lista del corte: 20 por página, como la lista de trabajadores. weekStart sale del resumen, así que espera a tenerlo.
// Al buscar o filtrar se queda la página anterior mientras llega la nueva, pero no al cambiar de semana: las filas de
// otra semana llenarían el formulario de esta.
export const useGetWeeklyCloseWorkers = ({ weekStart, search, salary }: TUseGetWeeklyCloseWorkersParams) => {
  const query = useInfiniteQuery({
    queryKey: ['weekly-close', 'workers', weekStart, search, salary],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getWeeklyCloseWorkers(weekStart!, pageParam, search, salary),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: (previousData, previousQuery) => (previousQuery?.queryKey[2] === weekStart ? previousData : undefined),
    enabled: !!weekStart,
  });

  const workers: TWeeklyCloseWorker[] = query.data?.pages.flatMap((page) => page.workers) ?? [];

  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    workers,
    totalCount,
  };
};
