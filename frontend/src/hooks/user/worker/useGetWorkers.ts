import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { getWorkers } from '@/services/user/worker/worker.service';
import type { TWorkerInList, TWorkerStatusFilter } from '@/schemas/user/worker/worker.schemas';

type TUseGetWorkersParams = {
  search: string;
  filter?: TWorkerStatusFilter;
  enabled?: boolean;
};

export const useGetWorkers = ({ search, filter, enabled = true }: TUseGetWorkersParams) => {
  const query = useInfiniteQuery({
    queryKey: ['workers', search, filter],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getWorkers(pageParam, search, filter),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
    enabled,
  });

  const workers: TWorkerInList[] = query.data?.pages.flatMap((page) => page.workers) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    workers,
    totalCount,
  };
};
