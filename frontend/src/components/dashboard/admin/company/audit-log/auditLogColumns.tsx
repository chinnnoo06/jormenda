import type { ColumnDef } from '@tanstack/react-table';
import type { TAuditLogForAdmin } from '@/schemas/audit-log/auditLog.schemas';
import { describeAuditLog } from '@/utils/auditLog';
import { AUDIT_ACTION_LABEL, AUDIT_ACTOR_LABEL } from '@/utils/data/dashboard/auditLogLabels';
import { formatDateTime } from '@/utils/formatDate';

// Columnas de la bitácora de una empresa en el panel del admin.
export const AUDIT_LOGS_COLUMNS: ColumnDef<TAuditLogForAdmin>[] = [
  {
    accessorKey: 'createdAt',
    header: 'Fecha',
    cell: ({ row }) => <span className="cifra whitespace-nowrap text-secondary">{formatDateTime(row.original.createdAt)}</span>,
    meta: { title: 'Fecha', className: 'w-44' },
  },
  {
    id: 'actor',
    header: 'Quién',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium whitespace-nowrap">{row.original.actor.name ?? AUDIT_ACTOR_LABEL[row.original.actor.type]}</span>
        {row.original.actor.name && <span className="text-secondary">{AUDIT_ACTOR_LABEL[row.original.actor.type]}</span>}
      </div>
    ),
    meta: { title: 'Quién' },
  },
  {
    id: 'action',
    header: 'Acción',
    cell: ({ row }) => AUDIT_ACTION_LABEL[row.original.action],
    meta: { title: 'Acción' },
  },
  {
    id: 'detail',
    header: 'Detalle',
    cell: ({ row }) => {
      const { detail, before, after } = describeAuditLog(row.original);
      return (
        <div className="flex min-w-64 flex-col gap-1.5 whitespace-normal">
          {detail && <p className="text-secondary">{detail}</p>}
          {(before || after) && (
            <p className="cifra inline-flex w-fit items-center gap-2 rounded-md bg-surface px-2 py-1 text-xs">
              {before && <span className="text-secondary line-through">{before}</span>}
              {before && after && (
                <span className="text-secondary" aria-hidden>
                  →
                </span>
              )}
              {after && <span className="font-semibold">{after}</span>}
            </p>
          )}
        </div>
      );
    },
    meta: { title: 'Detalle' },
  },
];
