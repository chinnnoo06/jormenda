import { useParams } from 'react-router';
import { AUDIT_LOGS_COLUMNS } from '@/components/dashboard/admin/company/audit-log/auditLogColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetAuditLogsForAdmin } from '@/hooks/audit-log/useGetAuditLogsForAdmin';
import { useGetCompanyForAdmin } from '@/hooks/company/useGetCompanyForAdmin';
import { NotFoundPage } from '../../NotFoundPage';

// /admin/empresas/:companyId/bitacora — solo cambios de la empresa y de sus periodos.
export const AdminCompanyAuditLogPage = () => {
  const { companyId } = useParams();
  const { data: company } = useGetCompanyForAdmin({ companyId });
  const { auditLogs, totalCount, isPending, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetAuditLogsForAdmin({ companyId });

  if (company === undefined) return <TableSkeleton />;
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
          <TableSkeleton />
        ) : (
          <DataTable
            data={auditLogs}
            columns={AUDIT_LOGS_COLUMNS}
            hideToolbar
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            emptyText="Todavía no hay movimientos."
          />
        )}
      </PageContent>
    </>
  );
};
