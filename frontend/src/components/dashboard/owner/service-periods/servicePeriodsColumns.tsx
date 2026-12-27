import type { ColumnDef } from '@tanstack/react-table';
import type { TServicePeriodForOwner } from '@/schemas/company/service-period/service-period.schemas';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import type { TServicePeriodStatus } from '@/utils/servicePeriodStatus';
import { Badge } from '../../ui/data-display/Badge';

export type TServicePeriodForOwnerRow = TServicePeriodForOwner & { status: TServicePeriodStatus };

export const SERVICE_PERIODS_COLUMNS: ColumnDef<TServicePeriodForOwnerRow>[] = [
  {
    id: 'range',
    accessorFn: (period) => `${formatLocalDate(period.startDate)} – ${formatLocalDate(period.endedEarlyOn ?? period.endDate)}`,
    header: 'Periodo',
    cell: ({ row }) => <span className="tabular-nums whitespace-nowrap">{row.getValue('range')}</span>,
    enableHiding: false,
    meta: { title: 'Periodo', card: 'title' },
  },
  {
    id: 'plan',
    accessorFn: (period) => period.plan.name,
    header: 'Plan',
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
    header: 'Estado',
    cell: ({ row }) => <Badge tone={SERVICE_PERIOD_STATUS[row.original.status].tone}>{SERVICE_PERIOD_STATUS[row.original.status].label}</Badge>,
    meta: { title: 'Estado', card: 'badge' },
  },
];
