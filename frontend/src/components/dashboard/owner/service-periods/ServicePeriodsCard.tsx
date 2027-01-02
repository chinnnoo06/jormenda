import { useMemo } from 'react';
import type { TServicePeriodForOwner } from '@/schemas/company/service-period/service-period.schemas';
import { todayIn } from '@/utils/formatDate';
import { getServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
import { Card } from '../../ui/data-display/Card';
import { DataTable } from '../../ui/table/DataTable';
import { SERVICE_PERIODS_COLUMNS } from './servicePeriodsColumns';

type TServicePeriodsCardProps = {
  servicePeriods: TServicePeriodForOwner[];
  timeZone: string;
};

export const ServicePeriodsCard = ({ servicePeriods, timeZone }: TServicePeriodsCardProps) => {
  const rows = useMemo(() => {
    const today = todayIn(timeZone);
    return servicePeriods.map((period) => ({ ...period, status: getServicePeriodStatus(period, today) }));
  }, [servicePeriods, timeZone]);

  return (
    <Card title="Periodos de servicio" description="Cada pago registrado (renovaciones y ampliaciones de lugares), del más reciente al más antiguo.">
      <DataTable data={rows} columns={SERVICE_PERIODS_COLUMNS} hideToolbar emptyText="Todavía no hay pagos registrados." />
    </Card>
  );
};
