import { useSearchParams } from 'react-router';
import { COMPANIES_COLUMNS } from '@/components/dashboard/admin/company/companiesColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetCompanies } from '@/hooks/company/useGetCompanies';
import { useSearch } from '@/hooks/ui/useSearch';
import type { TCompanyStatusFilter } from '@/types/company';
import { COMPANY_SERVICE, COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';

// Valor de ?estado= en la URL.
const STATUS_PARAM: Record<TCompanyStatusFilter, string> = {
  pending: 'pendiente',
  rejected: 'rechazada',
  active: 'vigente',
  expiring_soon: 'por-vencer',
  grace: 'en-gracia',
  expired: 'vencido',
  suspended: 'suspendida',
};

const STATUSES = Object.keys(STATUS_PARAM) as TCompanyStatusFilter[];

const STATUS_OPTIONS = STATUSES.map((status) => ({
  label: status === 'pending' || status === 'rejected' ? COMPANY_VALIDATION[status].label : COMPANY_SERVICE[status].label,
  value: status,
}));

// /admin/empresas
export const AdminCompaniesPage = () => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const [searchParams, setSearchParams] = useSearchParams();
  const status = STATUSES.find((option) => STATUS_PARAM[option] === searchParams.get('estado'));

  const setStatus = (value?: TCompanyStatusFilter) =>
    setSearchParams(
      (params) => {
        if (value) params.set('estado', STATUS_PARAM[value]);
        else params.delete('estado');
        return params;
      },
      { replace: true },
    );
  const { companies, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetCompanies({ search: debouncedSearch, filter: status });

  const filtered = !!debouncedSearch || !!status;

  return (
    <>
      <PageHeading title="Empresas" description="Revisa los registros y el servicio de cada empresa." />
      <PageContent>
        {isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={companies}
            columns={COMPANIES_COLUMNS}
            search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar empresa o RFC…' }}
            filters={[
              {
                id: 'status',
                title: 'Estado',
                options: STATUS_OPTIONS,
                value: status ? [status] : [],
                onChange: ([value]) => setStatus(STATUSES.find((option) => option === value)),
                single: true,
              },
            ]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={filtered ? 'No hay empresas con esa búsqueda o estado.' : 'Todavía no hay empresas registradas.'}
          />
        )}
      </PageContent>
    </>
  );
};
