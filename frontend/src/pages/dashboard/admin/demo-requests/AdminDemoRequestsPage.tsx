import { DEMO_REQUESTS_COLUMNS } from '@/components/dashboard/admin/demo-requests/demoRequestsColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetDemoRequests } from '@/hooks/demo-request/useGetDemoRequests';
import { useSearch } from '@/hooks/dashboard/useSearch';

// /admin/demos
export const AdminDemoRequestsPage = () => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { demoRequests, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetDemoRequests({ search: debouncedSearch });

  return (
    <>
      <PageHeading title="Demos" description="Quién pidió la demo en video desde la landing y cuántas veces la vio." />
      <PageContent>
        {isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={demoRequests}
            columns={DEMO_REQUESTS_COLUMNS}
            search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar nombre, correo o empresa…' }}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={debouncedSearch ? 'No hay solicitudes con esa búsqueda.' : 'Todavía nadie ha pedido la demo.'}
          />
        )}
      </PageContent>
    </>
  );
};
