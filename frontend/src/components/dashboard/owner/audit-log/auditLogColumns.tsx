import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { auditLogActionColumn, auditLogActorColumn, auditLogDateColumn } from '@/components/dashboard/audit-log/auditLogColumns';
import type { TAuditLogForOwner } from '@/schemas/audit-log/auditLog.schemas';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '../../ui/styles';
import { AuditLogDetailForOwner } from './AuditLogDetailForOwner';

// Columnas de la bitácora del dueño: las del admin más el trabajador al que toca cada entrada; el detalle usa la zona de la empresa.
export const AUDIT_LOGS_COLUMNS_FOR_OWNER: ColumnDef<TAuditLogForOwner>[] = [
  auditLogDateColumn(),
  auditLogActorColumn(),
  auditLogActionColumn(),
  {
    id: 'worker',
    header: 'Trabajador',
    cell: ({ row }) =>
      row.original.worker ? (
        <Link
          to={`/empresa/trabajadores/${row.original.worker.publicId}`}
          className={cn('w-fit rounded-xl font-medium whitespace-nowrap transition-colors duration-300 hover:text-brand', FOCUS_RING)}
        >
          {row.original.worker.fullName}
        </Link>
      ) : (
        <span className="text-secondary">—</span>
      ),
    meta: { title: 'Trabajador' },
  },
  {
    id: 'detail',
    header: 'Detalle',
    cell: ({ row }) => <AuditLogDetailForOwner log={row.original} />,
    meta: { title: 'Detalle', card: 'full' },
  },
];
