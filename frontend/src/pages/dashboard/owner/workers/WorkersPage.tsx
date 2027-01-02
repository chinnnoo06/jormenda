import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { PlanLimitNotice } from '@/components/dashboard/owner/workers/PlanLimitNotice';
import { CreateWorkerModal } from '@/components/dashboard/owner/workers/create/CreateWorkerModal';
import { WORKERS_COLUMNS } from '@/components/dashboard/owner/workers/workersColumns';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { usePlanLimit } from '@/hooks/company/usePlanLimit';
import { useSearch } from '@/hooks/dashboard/useSearch';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { useGetWorkers } from '@/hooks/user/worker/useGetWorkers';
import type { TWorkerStatusFilter } from '@/schemas/user/worker/worker.schemas';
import { WORKER_ACCOUNT, WORKER_STATUS } from '@/utils/data/dashboard/workerLabels';

const STATUS_PARAM: Record<TWorkerStatusFilter, string> = {
  activated: 'activo',
  pending: 'sin-activar',
  inactive: 'de-baja',
};

const STATUS_OPTIONS: TUrlFilterOption<TWorkerStatusFilter>[] = (Object.keys(STATUS_PARAM) as TWorkerStatusFilter[]).map((status) => ({
  value: status,
  label: status === 'inactive' ? WORKER_STATUS[status].label : WORKER_ACCOUNT[status].label,
  param: STATUS_PARAM[status],
}));

export const WorkersPage = () => {
  const readOnly = useOutletContext<boolean>();
  const { isFull } = usePlanLimit();
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { value: status, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: STATUS_OPTIONS });
  const { workers, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetWorkers({ search: debouncedSearch, filter: status });

  const filtered = !!debouncedSearch || !!status;

  return (
    <>
      <PageHeading
        title="Trabajadores"
        description="Da de alta a tu gente y mándale su enlace de activación para que empiece a marcar."
        actions={
          <ModalTrigger
            renderTrigger={(openModal) => (
              <ActionButton disabled={readOnly || isFull} onClick={openModal}>
                <HiOutlinePlus aria-hidden />
                Dar de alta
              </ActionButton>
            )}
          >
            {(closeModal, isOpen) => <CreateWorkerModal open={isOpen} onClose={closeModal} />}
          </ModalTrigger>
        }
      />
      <PageContent>
        <PlanLimitNotice readOnly={readOnly} />
        {isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={workers}
            columns={WORKERS_COLUMNS}
            search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar por nombre, usuario o número…' }}
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={filtered ? 'No hay trabajadores con esa búsqueda o filtros.' : 'Todavía no das de alta a nadie. Empieza con «Dar de alta».'}
          />
        )}
      </PageContent>
    </>
  );
};
