import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TCorrection, TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import { getCorrectionsForOwner } from '@/services/workday/correction.service';

// Bandeja del dueño; sin status, todas.
export const useGetCorrections = ({ status }: { status?: TCorrectionStatus }) => {
  const query = useInfiniteQuery({
    queryKey: ['corrections', 'list', status],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getCorrectionsForOwner(pageParam, status),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
  });

  const corrections: TCorrection[] = query.data?.pages.flatMap((page) => page.corrections) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    corrections,
    totalCount,
  };
};
