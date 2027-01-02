import type { ColumnDef } from '@tanstack/react-table';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND, CORRECTION_SOURCE_FOR_WORKER, CORRECTION_STATUS } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { formatDateTime } from '@/utils/formatDate';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { DataTableColumnHeader } from '@/components/dashboard/ui/table/DataTableColumnHeader';
import { MyCorrectionTimeChange } from './MyCorrectionTimeChange';
import { AcceptCorrectionButton } from './respond/AcceptCorrectionButton';
import { DisputeCorrectionButton } from './respond/DisputeCorrectionButton';

// Columnas de sus correcciones: qué se corrige, quién la hizo y cuándo, la hora, el motivo, el estado y, en las de su
// patrón que esperan respuesta, aceptar o impugnar.
export const MY_CORRECTIONS_COLUMNS: ColumnDef<TCorrection>[] = [
  {
    id: 'kind',
    header: 'Corrección',
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <p className="font-medium">{CORRECTION_KIND[row.original.kind]}</p>
        <p className="tabular-nums text-secondary">{correctionTarget(row.original)}</p>
      </div>
    ),
    enableHiding: false,
    meta: { title: 'Corrección', card: 'title' },
  },
  {
    id: 'source',
    accessorFn: (correction) => CORRECTION_SOURCE_FOR_WORKER[correction.source],
    header: ({ column }) => <DataTableColumnHeader column={column} title="Origen" />,
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <p>{CORRECTION_SOURCE_FOR_WORKER[row.original.source]}</p>
        <p className="tabular-nums text-secondary">{formatDateTime(row.original.createdAt)}</p>
      </div>
    ),
    meta: { title: 'Origen' },
  },
  {
    id: 'change',
    header: 'Hora',
    cell: ({ row }) => <MyCorrectionTimeChange correction={row.original} />,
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
          {responseComment && <p className="text-secondary">Tu comentario: «{responseComment}»</p>}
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
      row.original.status === 'awaiting_response' ? (
        <div className="flex justify-end gap-2">
          <DisputeCorrectionButton correction={row.original} />
          <AcceptCorrectionButton correction={row.original} />
        </div>
      ) : null,
    meta: { className: 'text-right', card: 'actions' },
  },
];
