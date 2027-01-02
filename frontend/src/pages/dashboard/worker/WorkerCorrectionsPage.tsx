import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { MY_CORRECTIONS_COLUMNS } from '@/components/dashboard/worker/corrections/myCorrectionsColumns';
import { useGetMyCorrections } from '@/hooks/workday/correction/useGetMyCorrections';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { CORRECTION_STATUSES, type TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_STATUS } from '@/utils/data/dashboard/correctionLabels';

// Valor de ?estado= en la URL (los mismos que en la bandeja del dueño).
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

// /trabajador/correcciones?estado=: las que pidió desde su Historial y los cambios de su patrón, con su estado.
export const WorkerCorrectionsPage = () => {
  const { value, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: STATUS_OPTIONS });
  const { corrections, totalCount, isPending, fetchStatus, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetMyCorrections({ status: value });

  return (
    <>
      <PageHeading
        title="Correcciones"
        description="Sigue tus solicitudes y revisa los cambios que hizo tu patrón. Para pedir una corrección, ve a tu Historial."
      />
      <PageContent>
        {isPending && fetchStatus === 'paused' ? (
          <OfflineUnavailable />
        ) : isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={corrections}
            columns={MY_CORRECTIONS_COLUMNS}
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={value ? 'No tienes correcciones con este estado.' : 'Todavía no tienes correcciones.'}
          />
        )}
      </PageContent>
    </>
  );
};
