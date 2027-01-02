import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TDemoRequest } from '@/schemas/demo-request/demo-request.schemas';
import { getDemoRequests } from '@/services/demo-request.service';

export const useGetDemoRequests = ({ search }: { search: string }) => {
  const query = useInfiniteQuery({
    queryKey: ['demo-requests', search],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getDemoRequests(pageParam, search),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
  });

  const demoRequests: TDemoRequest[] = query.data?.pages.flatMap((page) => page.demoRequests) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    demoRequests,
    totalCount,
  };
};
