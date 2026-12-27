import type { ColumnDef } from '@tanstack/react-table';
import type { TInvitation } from '@/schemas/company/invitation/invitation.schemas';
import { INVITATION_LABEL } from '@/utils/data/dashboard/invitationLabels';
import { formatDateTime } from '@/utils/formatDate';
import { Badge } from '../../ui/data-display/Badge';
import { DataTableColumnHeader } from '../../ui/table/DataTableColumnHeader';
import { RevokeInvitationButton } from './revoke/RevokeInvitationButton';

// Columnas de la lista de invitaciones del admin.
export const INVITATIONS_COLUMNS: ColumnDef<TInvitation>[] = [
  {
    id: 'recipient',
    accessorFn: (invitation) => invitation.recipientNote ?? '',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Para quién" />,
    cell: ({ row }) => {
      const { recipientNote, company } = row.original;
      return (
        <div className="flex flex-col">
          <span className={recipientNote ? 'font-medium' : 'text-secondary'}>{recipientNote ?? 'Sin nota'}</span>
          {company && <span className="text-secondary">La usó {company.tradeName ?? company.legalName}</span>}
        </div>
      );
    },
    enableHiding: false,
    meta: { title: 'Para quién', card: 'title' },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Creada" />,
    cell: ({ row }) => <span className="text-secondary">{formatDateTime(row.original.createdAt)}</span>,
    meta: { title: 'Creada' },
  },
  {
    accessorKey: 'expiresAt',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Vence" />,
    cell: ({ row }) => formatDateTime(row.original.expiresAt),
    meta: { title: 'Vence' },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <Badge tone={INVITATION_LABEL[row.original.status].tone}>{INVITATION_LABEL[row.original.status].label}</Badge>,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (row.original.status === 'pending' ? <RevokeInvitationButton invitation={row.original} /> : null),
    meta: { className: 'text-right', card: 'actions' },
  },
];
