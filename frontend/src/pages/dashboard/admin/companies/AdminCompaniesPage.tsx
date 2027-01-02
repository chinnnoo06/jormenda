import { COMPANIES_COLUMNS } from '@/components/dashboard/admin/companies/companiesColumns';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetCompanies } from '@/hooks/company/useGetCompanies';
import { useSearch } from '@/hooks/dashboard/useSearch';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { isValidationFilter, type TCompanyStatusFilter } from '@/schemas/company/company.schemas';
import { COMPANY_SERVICE, COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';

// Valor de ?estado= en la URL.
const STATUS_PARAM: Record<TCompanyStatusFilter, string> = {
  not_submitted: 'sin-enviar',
  pending: 'pendiente',
  rejected: 'rechazada',
  trial: 'en-prueba',
  trial_read_only: 'prueba-terminada',
  trial_locked: 'prueba-bloqueada',
  active: 'vigente',
  expiring_soon: 'por-vencer',
  grace: 'en-gracia',
  expired: 'vencido',
  suspended: 'suspendida',
};

const STATUS_OPTIONS: TUrlFilterOption<TCompanyStatusFilter>[] = (Object.keys(STATUS_PARAM) as TCompanyStatusFilter[]).map((status) => ({
  value: status,
  label: isValidationFilter(status) ? COMPANY_VALIDATION[status].label : COMPANY_SERVICE[status].label,
  param: STATUS_PARAM[status],
}));

// /admin/empresas
export const AdminCompaniesPage = () => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { value: status, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: STATUS_OPTIONS });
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
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={filtered ? 'No hay empresas con esa búsqueda o estado.' : 'Todavía no hay empresas registradas.'}
          />
        )}
      </PageContent>
    </>
  );
};
