import { useMemo } from 'react';
import { HiOutlineCreditCard } from 'react-icons/hi2';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { todayIn } from '@/utils/formatDate';
import { getServicePeriodStatus } from '@/utils/servicePeriodStatus';
import { ApproveCompanyButton } from '../detail/approve/ApproveCompanyButton';
import { CreateServicePeriodButton } from './create/CreateServicePeriodButton';
import { getServicePeriodsColumns } from './servicePeriodsColumns';
import { VoidServicePeriodButton } from './void/VoidServicePeriodButton';

type TServicePeriodsCardProps = {
  company: TCompanyForAdmin;
};

export const ServicePeriodsCard = ({ company }: TServicePeriodsCardProps) => {
  const columns = useMemo(() => getServicePeriodsColumns(company.id), [company.id]);
  const isPending = company.validationStatus === 'pending';
  const isApproved = company.validationStatus === 'approved';
  // Los periodos llegan del más reciente al más antiguo: el último es el primero sin anular (el único que el backend deja anular).
  const lastPeriod = company.servicePeriods.find((period) => !period.voidedAt);
  const rows = useMemo(() => {
    const today = todayIn(company.timeZone);
    return company.servicePeriods.map((period) => ({ ...period, status: getServicePeriodStatus(period, today) }));
  }, [company.servicePeriods, company.timeZone]);

  return (
    <Card
      title="Periodos de servicio"
      description="Cada alta, renovación o cambio de plan. Los anulados se conservan tachados."
      action={
        isApproved && (
          <div className="flex flex-wrap gap-2">
            {lastPeriod && <VoidServicePeriodButton company={company} period={lastPeriod} />}
            <CreateServicePeriodButton company={company} />
          </div>
        )
      }
    >
      {isApproved ? (
        <DataTable
          data={rows}
          columns={columns}
          columnFilters={[{ columnId: 'status', title: 'Estado', options: Object.entries(SERVICE_PERIOD_STATUS).map(([value, { label }]) => ({ label, value })) }]}
          searchKey="note"
          searchPlaceholder="Buscar en las notas…"
          emptyText="No hay periodos con estos filtros."
        />
      ) : (
        <EmptyState
          title="Todavía no hay periodos"
          icon={<HiOutlineCreditCard />}
          action={isPending && <ApproveCompanyButton company={company} />}
        >
          El primer periodo se registra al aprobar la empresa.
        </EmptyState>
      )}
    </Card>
  );
};
