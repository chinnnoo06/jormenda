import { AUDIT_LOGS_COLUMNS_FOR_OWNER } from '@/components/dashboard/owner/audit-log/auditLogColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetAuditLogsForOwner } from '@/hooks/audit-log/useGetAuditLogsForOwner';
import { useUrlFilter } from '@/hooks/dashboard/useUrlFilter';
import { AUDIT_ENTITY_LABEL, OWNER_AUDIT_ENTITIES } from '@/utils/data/dashboard/auditLogLabels';

const ENTITY_OPTIONS = OWNER_AUDIT_ENTITIES.map((entity) => ({ value: entity, ...AUDIT_ENTITY_LABEL[entity] }));

export const AuditLogPage = () => {
  const { value: entity, filter } = useUrlFilter({ id: 'entity', title: 'Tipo', param: 'tipo', options: ENTITY_OPTIONS });
  const { auditLogs, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetAuditLogsForOwner({ entity });

  return (
    <>
      <PageHeading title="Bitácora" description="Quién cambió qué y cuándo. No se puede editar ni borrar." />
      <PageContent>
        {isPending ? (
          <TableSkeleton columns={5} />
        ) : (
          <DataTable
            data={auditLogs}
            columns={AUDIT_LOGS_COLUMNS_FOR_OWNER}
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={entity ? 'No hay movimientos de ese tipo.' : 'Todavía no hay movimientos.'}
          />
        )}
      </PageContent>
    </>
  );
};
