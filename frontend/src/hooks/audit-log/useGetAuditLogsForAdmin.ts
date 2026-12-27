import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TAuditEntity, TAuditLogForAdmin } from '@/schemas/audit-log/auditLog.schemas';
import { getAuditLogsForAdmin } from '@/services/auditLog.service';

type TUseGetAuditLogsForAdminParams = {
  companyId: string | undefined;
  entity?: TAuditEntity;
};

export const useGetAuditLogsForAdmin = ({ companyId, entity }: TUseGetAuditLogsForAdminParams) => {
  const query = useInfiniteQuery({
    queryKey: ['audit-logs', Number(companyId), entity],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getAuditLogsForAdmin(companyId as string, pageParam, entity),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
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
