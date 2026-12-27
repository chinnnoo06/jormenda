import { useParams } from 'react-router';
import { AUDIT_LOGS_COLUMNS } from '@/components/dashboard/admin/companies/audit-log/auditLogColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetAuditLogsForAdmin } from '@/hooks/audit-log/useGetAuditLogsForAdmin';
import { useGetCompanyForAdmin } from '@/hooks/company/useGetCompanyForAdmin';
import { useUrlFilter } from '@/hooks/ui/useUrlFilter';
import { ADMIN_AUDIT_ENTITIES, AUDIT_ENTITY_LABEL } from '@/utils/data/dashboard/auditLogLabels';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

const ENTITY_OPTIONS = ADMIN_AUDIT_ENTITIES.map((entity) => ({ value: entity, ...AUDIT_ENTITY_LABEL[entity] }));

// /admin/empresas/:companyId/bitacora — solo cambios de la empresa y de sus periodos, con filtro por tipo (?tipo=).
export const AdminCompanyAuditLogPage = () => {
  const { companyId } = useParams();
  const { data: company } = useGetCompanyForAdmin({ companyId });
  const { value: entity, filter } = useUrlFilter({ id: 'entity', title: 'Tipo', param: 'tipo', options: ENTITY_OPTIONS });
  const { auditLogs, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetAuditLogsForAdmin({ companyId, entity });

  if (company === undefined) return <TableSkeleton columns={4} />;
  if (company === null) return <NotFoundPage embedded />;

  return (
    <>
      <PageHeading
        back={{ href: `/admin/empresas/${companyId}`, label: company.tradeName ?? company.legalName }}
        title="Bitácora"
        description="Cambios de la empresa y de sus periodos."
      />
      <PageContent>
        {isPending ? (
          <TableSkeleton columns={4} />
        ) : (
          <DataTable
            data={auditLogs}
            columns={AUDIT_LOGS_COLUMNS}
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
