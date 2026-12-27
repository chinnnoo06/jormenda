import { HiOutlineBell, HiOutlineChevronDown } from 'react-icons/hi2';
import type { TNotificationItem } from '@/types/dashboard/notification';
import { cn } from '@/utils/cn';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { DataTableFacetedFilter } from '@/components/dashboard/ui/table/DataTableFacetedFilter';
import type { TDataTableFilter } from '@/components/dashboard/ui/table/DataTableFacetedFilter';
import { NotificationList } from './NotificationList';

type TNotificationsCardProps = {
  notifications: TNotificationItem[];
  filter: TDataTableFilter;
  totalCount: number;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  /** Mientras llega la consulta de otro filtro (keepPreviousData). */
  refreshing: boolean;
  onOpen: (notification: TNotificationItem) => void;
  /** Texto del estado vacío sin filtro (cambia por rol). */
  emptyText: string;
};

const FILTERED_EMPTY = { unread: 'No tienes notificaciones sin leer.', read: 'Todavía no has leído ninguna notificación.' } as const;

// Igual que un DataTable paginado: arriba el filtro (el mismo de las tablas, suelto: la lista no es una tabla), la lista
// en su tarjeta y abajo «Mostrando N de M» con «Cargar más».
export const NotificationsCard = ({ notifications, filter, totalCount, hasMore, loadingMore, onLoadMore, refreshing, onOpen, emptyText }: TNotificationsCardProps) => {
  const filtered = filter.value[0] as keyof typeof FILTERED_EMPTY | undefined;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <DataTableFacetedFilter {...filter} />
      </div>
      <div aria-busy={refreshing || undefined} className={cn('transition-opacity duration-300', refreshing && 'opacity-60')}>
        <Card flush={notifications.length > 0}>
          {notifications.length > 0 ? (
            <NotificationList notifications={notifications} onOpen={onOpen} />
          ) : (
            <EmptyState title={filtered ? 'Sin resultados' : 'Sin notificaciones'} icon={<HiOutlineBell aria-hidden />}>
              {filtered ? FILTERED_EMPTY[filtered] : emptyText}
            </EmptyState>
          )}
        </Card>
      </div>
      {notifications.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary lg:text-sm">
          <span className="tabular-nums">{`Mostrando ${notifications.length} de ${totalCount}`}</span>
          {hasMore && (
            <ActionButton variant="ghost" loading={loadingMore} onClick={onLoadMore}>
              <HiOutlineChevronDown aria-hidden />
              {loadingMore ? 'Cargando…' : 'Cargar más'}
            </ActionButton>
          )}
        </div>
      )}
    </div>
  );
};
