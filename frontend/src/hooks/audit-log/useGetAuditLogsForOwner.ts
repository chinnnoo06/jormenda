import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TAuditEntity, TAuditLogForOwner } from '@/schemas/audit-log/auditLog.schemas';
import { getAuditLogsForOwner } from '@/services/auditLog.service';

export const useGetAuditLogsForOwner = ({ entity }: { entity?: TAuditEntity }) => {
  const query = useInfiniteQuery({
    queryKey: ['company', 'audit-logs', entity],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getAuditLogsForOwner(pageParam, entity),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
  });

  const auditLogs: TAuditLogForOwner[] = query.data?.pages.flatMap((page) => page.auditLogs) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    auditLogs,
    totalCount,
  };
};
