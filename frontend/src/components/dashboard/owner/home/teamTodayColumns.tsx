import type { ColumnDef } from '@tanstack/react-table';
import type { TWorkerToday } from '@/schemas/workday/time-record/time-record.response.schemas';
import { WORKDAY_STATE } from '@/utils/data/dashboard/punchLabels';
import { formatMinutes } from '@/utils/formatHours';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { ProgressBar } from '@/components/dashboard/ui/feedback/ProgressBar';
import { DataTableColumnHeader } from '@/components/dashboard/ui/table/DataTableColumnHeader';
import { WorkerIdentity } from '@/components/dashboard/owner/workers/WorkerIdentity';
import { TeamTodaySince } from './TeamTodaySince';

// Desde este porcentaje del límite del día la barra pasa a ámbar (igual que «Hoy» del trabajador).
const ALERT_PERCENT = 85;

// Columnas del panel «ahora»: quién, su estado, desde qué hora, lo trabajado contra su límite del día y sus avisos.
export const TEAM_TODAY_COLUMNS: ColumnDef<TWorkerToday>[] = [
  {
    accessorKey: 'fullName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => (
      <WorkerIdentity
        name={row.original.fullName}
        initials={getInitials(row.original.fullName)}
        avatar={getUploadUrl('workers', row.original.avatar)}
        detail={row.original.employeeNumber ? `No. ${row.original.employeeNumber}` : undefined}
        href={`/empresa/trabajadores/${row.original.publicId}`}
      />
    ),
    enableHiding: false,
    meta: { title: 'Trabajador', card: 'title' },
  },
  {
    id: 'state',
    accessorFn: (worker) => WORKDAY_STATE[worker.state].label,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <Badge tone={WORKDAY_STATE[row.original.state].tone}>{WORKDAY_STATE[row.original.state].label}</Badge>,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'since',
    header: 'Desde',
    cell: ({ row }) => <TeamTodaySince worker={row.original} />,
    meta: { title: 'Desde' },
  },
  {
    accessorKey: 'workedMinutes',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Horas de hoy" />,
    cell: ({ row }) => {
      const { fullName, workedMinutes, maxDailyMinutes, breakMinutes } = row.original;
      const percent = maxDailyMinutes > 0 ? (workedMinutes / maxDailyMinutes) * 100 : 0;
      return (
        <div className="flex min-w-48 flex-col gap-1">
          <div className="flex items-center gap-2">
            <ProgressBar value={percent} tone={percent >= ALERT_PERCENT ? 'alert' : 'brand'} label={`Horas de hoy de ${fullName}`} className="flex-1" />
            <span className="tabular-nums shrink-0">
              <span className="font-medium">{formatMinutes(workedMinutes)}</span>
              <span className="text-secondary"> / {formatMinutes(maxDailyMinutes)}</span>
            </span>
          </div>
          {breakMinutes > 0 && <p className="tabular-nums text-secondary">Descanso {formatMinutes(breakMinutes)}</p>}
        </div>
      );
    },
    meta: { title: 'Horas de hoy' },
  },
  {
    id: 'warnings',
    accessorKey: 'warningsCount',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Avisos" />,
    cell: ({ row }) => {
      const count = row.original.warningsCount;
      if (!count) return <span className="text-secondary">—</span>;
      return <Badge tone="alert">{count === 1 ? '1 aviso' : `${count} avisos`}</Badge>;
    },
    meta: { title: 'Avisos' },
  },
];
