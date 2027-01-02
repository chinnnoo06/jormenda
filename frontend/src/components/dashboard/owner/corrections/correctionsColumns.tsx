import type { ColumnDef } from '@tanstack/react-table';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND, CORRECTION_SOURCE, CORRECTION_STATUS } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { formatDateTime } from '@/utils/formatDate';
import { getInitials } from '@/utils/dashboard/initials';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { DataTableColumnHeader } from '@/components/dashboard/ui/table/DataTableColumnHeader';
import { WorkerIdentity } from '@/components/dashboard/owner/workers/WorkerIdentity';
import { ApproveCorrectionButton } from './approve/ApproveCorrectionButton';
import { CorrectionTimeChange } from './CorrectionTimeChange';
import { RejectCorrectionButton } from './reject/RejectCorrectionButton';

// Columnas de la bandeja: quién y cuándo, qué se corrige, la hora, el motivo, el estado y, si está pendiente,
// aprobar o rechazar (la corrección no tiene página de detalle).
export const CORRECTIONS_COLUMNS: ColumnDef<TCorrection>[] = [
  {
    id: 'worker',
    accessorFn: (correction) => correction.worker.fullName,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => (
      <WorkerIdentity
        name={row.original.worker.fullName}
        initials={getInitials(row.original.worker.fullName)}
        detail={`${CORRECTION_SOURCE[row.original.source]} · ${formatDateTime(row.original.createdAt)}`}
        href={`/empresa/trabajadores/${row.original.worker.publicId}`}
      />
    ),
    enableHiding: false,
    meta: { title: 'Trabajador', card: 'title' },
  },
  {
    id: 'kind',
    header: 'Corrección',
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <p className="font-medium">{CORRECTION_KIND[row.original.kind]}</p>
        <p className="tabular-nums text-secondary">{correctionTarget(row.original)}</p>
      </div>
    ),
    meta: { title: 'Corrección' },
  },
  {
    id: 'change',
    header: 'Hora',
    cell: ({ row }) => <CorrectionTimeChange correction={row.original} />,
    meta: { title: 'Hora' },
  },
  {
    id: 'reason',
    header: 'Motivo',
    cell: ({ row }) => {
      const { reason, note, rejectionReason, responseComment } = row.original;
      return (
        <div className="flex min-w-56 flex-col gap-1 whitespace-normal">
          <p>{reason.name}</p>
          {note && <p className="text-secondary">«{note}»</p>}
          {rejectionReason && <p className="text-secondary">Motivo del rechazo: {rejectionReason}</p>}
          {responseComment && <p className="text-secondary">Comentario del trabajador: «{responseComment}»</p>}
        </div>
      );
    },
    meta: { title: 'Motivo', card: 'full' },
  },
  {
    id: 'status',
    accessorFn: (correction) => CORRECTION_STATUS[correction.status].label,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <Badge tone={CORRECTION_STATUS[row.original.status].tone}>{CORRECTION_STATUS[row.original.status].label}</Badge>,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'actions',
    cell: ({ row }) =>
      row.original.status === 'pending' ? (
        <div className="flex justify-end gap-2">
          <RejectCorrectionButton correction={row.original} />
          <ApproveCorrectionButton correction={row.original} />
        </div>
      ) : null,
    meta: { className: 'text-right', card: 'actions' },
  },
];
