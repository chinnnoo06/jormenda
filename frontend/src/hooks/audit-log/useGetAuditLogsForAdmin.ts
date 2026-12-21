import { useInfiniteQuery } from '@tanstack/react-query';
import type { TAuditLogForAdmin } from '@/schemas/audit-log/auditLog.schemas';
import { getAuditLogsForAdmin } from '@/services/auditLog.service';

export const useGetAuditLogsForAdmin = ({ companyId }: { companyId: string | undefined }) => {
  const query = useInfiniteQuery({
    queryKey: ['audit-logs', companyId],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getAuditLogsForAdmin(companyId as string, pageParam),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    enabled: Boolean(companyId),
  });

  const auditLogs: TAuditLogForAdmin[] = query.data?.pages.flatMap((page) => page.auditLogs) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    auditLogs,
    totalCount,
  };
};
