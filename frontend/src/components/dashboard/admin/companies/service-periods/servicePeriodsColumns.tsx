import { ServicePeriodAmount } from '@/components/dashboard/service-periods/ServicePeriodAmount';
import type { ColumnDef } from '@tanstack/react-table';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { cn } from '@/utils/cn';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { BILLING_CYCLE_LABEL, SERVICE_PERIOD_TYPE_LABEL } from '@/utils/data/dashboard/servicePeriodOptions';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import type { TServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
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
    id: 'type',
    accessorFn: (period) => SERVICE_PERIOD_TYPE_LABEL[period.type],
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tipo" />,
    meta: { title: 'Tipo' },
  },
  {
    accessorKey: 'seats',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Lugares" />,
    cell: ({ row }) => <span className="tabular-nums">{row.original.seats}</span>,
    meta: { title: 'Lugares' },
  },
  {
    accessorKey: 'months',
    header: 'Ciclo',
    cell: ({ row }) => (
      <span className="flex flex-col">
        {BILLING_CYCLE_LABEL[row.original.billingCycle]} · {row.original.months} {row.original.months === 1 ? 'mes' : 'meses'}
        <span className="text-secondary">
          {formatMoney(row.original.monthlyPriceCents)} al mes{row.original.discountPercent > 0 && ` · ${row.original.discountPercent} % fundadora`}
        </span>
      </span>
    ),
    meta: { title: 'Ciclo' },
  },
  {
    accessorKey: 'totalCents',
    header: () => <span className="block text-right">Monto</span>,
    cell: ({ row }) => <ServicePeriodAmount {...row.original} />,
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
        {row.original.paymentReference && <span>Referencia: {row.original.paymentReference}</span>}
        {row.original.note ?? (!row.original.paymentReference && '—')}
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
