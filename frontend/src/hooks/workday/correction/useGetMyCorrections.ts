import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TCorrection, TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import { getMyCorrections } from '@/services/workday/correction.service';

// Las correcciones del trabajador (las suyas y las de su patrón); sin status, todas. Cuelga de ['my-workday']: se
// refresca al pedir una corrección o responder una.
export const useGetMyCorrections = ({ status }: { status?: TCorrectionStatus }) => {
  const query = useInfiniteQuery({
    queryKey: ['my-workday', 'corrections', 'list', status],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getMyCorrections(pageParam, status),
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
