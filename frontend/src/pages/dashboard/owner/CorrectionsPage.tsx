import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { CORRECTIONS_COLUMNS } from '@/components/dashboard/owner/corrections/correctionsColumns';
import { PickWorkerModal } from '@/components/dashboard/owner/corrections/PickWorkerModal';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetCorrections } from '@/hooks/workday/correction/useGetCorrections';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { CORRECTION_STATUSES, type TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_STATUS } from '@/utils/data/dashboard/correctionLabels';

// Valor de ?estado= en la URL.
const STATUS_PARAM: Record<TCorrectionStatus, string> = {
  pending: 'pendiente',
  approved: 'aprobada',
  rejected: 'rechazada',
  awaiting_response: 'esperando-respuesta',
  accepted: 'aceptada',
  disputed: 'impugnada',
};

const STATUS_OPTIONS: TUrlFilterOption<TCorrectionStatus>[] = CORRECTION_STATUSES.map((status) => ({
  value: status,
  label: CORRECTION_STATUS[status].label,
  param: STATUS_PARAM[status],
}));

// /empresa/correcciones — bandeja con filtro de estado (?estado=); aprobar y rechazar en cada fila.
export const CorrectionsPage = () => {
  const readOnly = useOutletContext<boolean>();
  const { value, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: STATUS_OPTIONS });
  const { corrections, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetCorrections({ status: value });

  return (
    <>
      <PageHeading
        title="Correcciones"
        description="Aprueba o rechaza lo que pide tu gente, y corrige tú un registro cuando haga falta."
        actions={
          <ModalTrigger
            renderTrigger={(openModal) => (
              <ActionButton disabled={readOnly} onClick={openModal}>
                <HiOutlinePencilSquare aria-hidden />
                Corregir un registro
              </ActionButton>
            )}
          >
            {(closeModal, isOpen) => <PickWorkerModal open={isOpen} onClose={closeModal} />}
          </ModalTrigger>
        }
      />
      <PageContent>
        {isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={corrections}
            columns={CORRECTIONS_COLUMNS}
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={value ? 'No hay correcciones con este estado.' : 'Todavía no hay correcciones.'}
          />
        )}
      </PageContent>
    </>
  );
};
