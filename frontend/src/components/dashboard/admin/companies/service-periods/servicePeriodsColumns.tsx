import type { ColumnDef } from '@tanstack/react-table';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { cn } from '@/utils/cn';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import type { TServicePeriodStatus } from '@/utils/servicePeriodStatus';
import { Badge } from '../../../ui/data-display/Badge';
import { DataTableColumnHeader } from '../../../ui/table/DataTableColumnHeader';
import { UpdateServicePeriodNoteButton } from './update-note/UpdateServicePeriodNoteButton';

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

// Los anulados van tachados; la nota se edita desde el botón de cada fila.
// Cada fila trae su estado ya calculado (sale de las fechas y de la zona de la empresa) y el id de su empresa.
export type TServicePeriodForAdminRow = TServicePeriodForAdmin & { status: TServicePeriodStatus; companyId: number };

export const SERVICE_PERIODS_COLUMNS: ColumnDef<TServicePeriodForAdminRow>[] = [
  {
    id: 'range',
    accessorFn: (period) => `${formatLocalDate(period.startDate)} – ${formatLocalDate(period.endedEarlyOn ?? period.endDate)}`,
    header: 'Periodo',
    cell: ({ row }) => <span className={cn('tabular-nums whitespace-nowrap', row.original.status === 'voided' && 'text-secondary line-through')}>{row.getValue('range')}</span>,
    enableHiding: false,
    meta: { title: 'Periodo', card: 'title' },
  },
  {
    id: 'plan',
    accessorFn: (period) => period.plan.name,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Plan" />,
    filterFn: filterIn,
    meta: { title: 'Plan' },
  },
  {
    accessorKey: 'months',
    header: 'Duración',
    cell: ({ row }) => `${row.original.months} ${row.original.months === 1 ? 'mes' : 'meses'}`,
    meta: { title: 'Duración' },
  },
  {
    accessorKey: 'amountCents',
    header: () => <span className="block text-right">Monto</span>,
    cell: ({ row }) => <span className="tabular-nums block text-right">{formatMoney(row.original.amountCents)}</span>,
    enableSorting: false,
    meta: { title: 'Monto' },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <Badge tone={SERVICE_PERIOD_STATUS[row.original.status].tone}>{SERVICE_PERIOD_STATUS[row.original.status].label}</Badge>,
    filterFn: filterIn,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    accessorKey: 'note',
    header: 'Nota',
    cell: ({ row }) => (
      <span className="flex min-w-48 flex-col gap-1 whitespace-normal text-secondary">
        {row.original.note ?? '—'}
        {row.original.voidReason && <span>Anulado: {row.original.voidReason}</span>}
      </span>
    ),
    meta: { title: 'Nota', card: 'full' },
  },
  {
    id: 'actions',
    cell: ({ row }) =>
      row.original.status !== 'voided' && <UpdateServicePeriodNoteButton companyId={row.original.companyId} period={row.original} />,
    meta: { className: 'text-right', card: 'actions' },
  },
];
