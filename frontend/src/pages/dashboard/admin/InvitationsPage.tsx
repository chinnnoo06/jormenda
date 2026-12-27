import { HiOutlinePlus } from 'react-icons/hi2';
import { CreateInvitationModal } from '@/components/dashboard/admin/invitations/create/CreateInvitationModal';
import { INVITATIONS_COLUMNS } from '@/components/dashboard/admin/invitations/invitationsColumns';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetInvitations } from '@/hooks/company/invitation/useGetInvitations';
import { useSearch } from '@/hooks/ui/useSearch';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/ui/useUrlFilter';
import { INVITATION_STATUSES, type TInvitationStatus } from '@/schemas/company/invitation/invitation.schemas';
import { INVITATION_LABEL } from '@/utils/data/dashboard/invitationLabels';

// Valor de ?estado= en la URL.
const STATUS_PARAM: Record<TInvitationStatus, string> = { pending: 'vigente', used: 'usada', expired: 'vencida', revoked: 'revocada' };

const STATUS_OPTIONS: TUrlFilterOption<TInvitationStatus>[] = INVITATION_STATUSES.map((status) => ({ value: status, label: INVITATION_LABEL[status].label, param: STATUS_PARAM[status] }));

export const InvitationsPage = () => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { value: status, filter } = useUrlFilter({ id: 'status', title: 'Estado', param: 'estado', options: STATUS_OPTIONS });
  const { invitations, totalCount, isPending, isPlaceholderData, hasNextPage, isFetchingNextPage, fetchNextPage } = useGetInvitations({ search: debouncedSearch, status });

  const filtered = !!debouncedSearch || !!status;

  return (
    <>
      <PageHeading
        title="Invitaciones"
        description="Cada empresa se registra con un enlace de invitación. Genera uno y mándalo por WhatsApp o correo."
        actions={
          <ModalTrigger
            renderTrigger={(openModal) => (
              <ActionButton onClick={openModal}>
                <HiOutlinePlus aria-hidden />
                Generar invitación
              </ActionButton>
            )}
          >
            {(closeModal, isOpen) => <CreateInvitationModal open={isOpen} onClose={closeModal} />}
          </ModalTrigger>
        }
      />
      <PageContent>
        {isPending ? (
          <TableSkeleton />
        ) : (
          <DataTable
            data={invitations}
            columns={INVITATIONS_COLUMNS}
            search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar por nota o empresa…' }}
            filters={[filter]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={filtered ? 'No hay invitaciones con esa búsqueda o estado.' : 'Todavía no hay invitaciones. Genera la primera.'}
          />
        )}
      </PageContent>
    </>
  );
};
