import type { ColumnDef } from '@tanstack/react-table';
import { HiOutlineEye } from 'react-icons/hi2';
import type { TWorkerInList } from '@/schemas/user/worker/worker.schemas';
import { WORKER_ACCOUNT, WORKER_STATUS } from '@/utils/data/dashboard/workerLabels';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { DataTableColumnHeader } from '@/components/dashboard/ui/table/DataTableColumnHeader';
import { WorkerIdentity } from './WorkerIdentity';

// Columnas de la lista de trabajadores del dueño.
export const WORKERS_COLUMNS: ColumnDef<TWorkerInList>[] = [
  {
    accessorKey: 'fullName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => (
      <WorkerIdentity
        name={row.original.fullName}
        initials={getInitials(row.original.fullName)}
        avatar={getUploadUrl('workers', row.original.avatar)}
        detail={row.original.employeeNumber ? `${row.original.username} · No. ${row.original.employeeNumber}` : row.original.username}
        href={`/empresa/trabajadores/${row.original.publicId}`}
      />
    ),
    enableHiding: false,
    meta: { title: 'Trabajador', card: 'title' },
  },
  {
    accessorKey: 'position',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Puesto" />,
    cell: ({ row }) => row.original.position,
    meta: { title: 'Puesto' },
  },
  {
    id: 'status',
    accessorFn: (worker) => (!worker.isActive ? 0 : worker.hasAccess ? 2 : 1),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    // Igual que el filtro: de baja, o la cuenta de los activos (sin activar todavía no puede marcar).
    cell: ({ row }) => {
      const status = row.original.isActive ? WORKER_ACCOUNT[row.original.hasAccess ? 'activated' : 'pending'] : WORKER_STATUS.inactive;
      return <Badge tone={status.tone}>{status.label}</Badge>;
    },
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <LinkButton href={`/empresa/trabajadores/${row.original.publicId}`} variant="outline" aria-label={`Ver detalle de ${row.original.fullName}`}>
        <HiOutlineEye aria-hidden />
        Ver detalle
      </LinkButton>
    ),
    meta: { className: 'text-right', card: 'actions' },
  },
];
