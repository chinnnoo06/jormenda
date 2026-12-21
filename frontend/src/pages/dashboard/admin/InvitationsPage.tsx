import { useSearchParams } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { CreateInvitationModal } from '@/components/dashboard/admin/invitation/create/CreateInvitationModal';
import { INVITATIONS_COLUMNS } from '@/components/dashboard/admin/invitation/invitationsColumns';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import { useGetInvitations } from '@/hooks/company/invitation/useGetInvitations';
import { useSearch } from '@/hooks/ui/useSearch';
import { INVITATION_STATUSES, type TInvitationStatus } from '@/schemas/company/invitation/invitation.schemas';
import { INVITATION_LABEL } from '@/utils/data/dashboard/invitationLabels';

const STATUS_OPTIONS = INVITATION_STATUSES.map((status) => ({ label: INVITATION_LABEL[status].label, value: status }));

// Valor de ?estado= en la URL.
const STATUS_PARAM: Record<TInvitationStatus, string> = { pending: 'vigente', used: 'usada', expired: 'vencida', revoked: 'revocada' };

export const InvitationsPage = () => {
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const [searchParams, setSearchParams] = useSearchParams();
  const status = INVITATION_STATUSES.find((option) => STATUS_PARAM[option] === searchParams.get('estado'));

  const setStatus = (value?: TInvitationStatus) =>
    setSearchParams(
      (params) => {
        if (value) params.set('estado', STATUS_PARAM[value]);
        else params.delete('estado');
        return params;
      },
      { replace: true },
    );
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
            filters={[
              {
                id: 'status',
                title: 'Estado',
                options: STATUS_OPTIONS,
                value: status ? [status] : [],
                onChange: ([value]) => setStatus(INVITATION_STATUSES.find((option) => option === value)),
                single: true,
              },
            ]}
            pagination={{ hasMore: hasNextPage, loadingMore: isFetchingNextPage, onLoadMore: () => fetchNextPage(), totalCount }}
            refreshing={isPlaceholderData}
            emptyText={filtered ? 'No hay invitaciones con esa búsqueda o estado.' : 'Todavía no hay invitaciones. Genera la primera.'}
          />
        )}
      </PageContent>
    </>
  );
};
