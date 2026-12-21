import { AuditLogTable } from '@/components/dashboard/audit-log/AuditLogTable';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { COMPANY_AUDIT_LOG } from '@/utils/data/auditLog';

// /empresa/bitacora — tabla con búsqueda, filtros y «Cargar más».
export const AuditLogPage = () => {
  const loading = useDemoLoading();

  return (
    <>
      <PageHeading title="Bitácora" description="Quién cambió qué y cuándo. No se puede editar ni borrar." />
      <PageContent>{loading ? <TableSkeleton columns={4} /> : <AuditLogTable entries={COMPANY_AUDIT_LOG} />}</PageContent>
    </>
  );
};
