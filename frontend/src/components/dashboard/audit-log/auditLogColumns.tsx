import type { ColumnDef } from '@tanstack/react-table';
import type { TAuditLog } from '@/schemas/audit-log/auditLog.schemas';
import { AUDIT_ACTION_LABEL, AUDIT_ACTOR_LABEL } from '@/utils/data/dashboard/auditLogLabels';
import { formatDateTime } from '@/utils/formatDate';
import { AuditLogDetail } from './AuditLogDetail';

// Columnas que comparten la bitácora del admin y la del dueño; cada panel arma su lista con ellas.

export const auditLogDateColumn = <T extends TAuditLog>(): ColumnDef<T> => ({
  accessorKey: 'createdAt',
  header: 'Fecha',
  cell: ({ row }) => <span className="tabular-nums whitespace-nowrap text-secondary">{formatDateTime(row.original.createdAt)}</span>,
  meta: { title: 'Fecha', className: 'w-44' },
});

export const auditLogActorColumn = <T extends TAuditLog>(): ColumnDef<T> => ({
  id: 'actor',
  header: 'Quién',
  cell: ({ row }) => (
    <div className="flex flex-col gap-1">
      <span className="font-medium whitespace-nowrap">{row.original.actor.name ?? AUDIT_ACTOR_LABEL[row.original.actor.type]}</span>
      {row.original.actor.name && <span className="text-secondary">{AUDIT_ACTOR_LABEL[row.original.actor.type]}</span>}
    </div>
  ),
  meta: { title: 'Quién' },
});

export const auditLogActionColumn = <T extends TAuditLog>(): ColumnDef<T> => ({
  id: 'action',
  header: 'Acción',
  cell: ({ row }) => AUDIT_ACTION_LABEL[row.original.action],
  meta: { title: 'Acción', card: 'title' },
});

export const auditLogDetailColumn = <T extends TAuditLog>(): ColumnDef<T> => ({
  id: 'detail',
  header: 'Detalle',
  cell: ({ row }) => <AuditLogDetail log={row.original} />,
  meta: { title: 'Detalle', card: 'full' },
});
