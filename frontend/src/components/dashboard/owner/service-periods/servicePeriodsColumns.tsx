import { ServicePeriodAmount } from '@/components/dashboard/service-periods/ServicePeriodAmount';
import type { ColumnDef } from '@tanstack/react-table';
import type { TServicePeriodForOwner } from '@/schemas/company/service-period/service-period.schemas';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { BILLING_CYCLE_LABEL, SERVICE_PERIOD_TYPE_LABEL } from '@/utils/data/dashboard/servicePeriodOptions';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import type { TServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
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
    id: 'type',
    accessorFn: (period) => SERVICE_PERIOD_TYPE_LABEL[period.type],
    header: 'Tipo',
    meta: { title: 'Tipo' },
  },
  {
    accessorKey: 'seats',
    header: 'Lugares',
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
          {formatMoney(row.original.monthlyPriceCents)} al mes{row.original.discountPercent > 0 && ` · ${row.original.discountPercent} % de fundadora`}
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
    header: 'Estado',
    cell: ({ row }) => <Badge tone={SERVICE_PERIOD_STATUS[row.original.status].tone}>{SERVICE_PERIOD_STATUS[row.original.status].label}</Badge>,
    meta: { title: 'Estado', card: 'badge' },
  },
];
