import { useMemo } from 'react';
import { HiOutlineCreditCard } from 'react-icons/hi2';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { DataTable } from '@/components/dashboard/ui/table/DataTable';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { SERVICE_PERIOD_STATUS } from '@/utils/data/dashboard/companyLabels';
import { todayIn } from '@/utils/formatDate';
import { getServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
import { ApproveCompanyButton } from '../detail/approve/ApproveCompanyButton';
import { CreateServicePeriodButton } from './create/CreateServicePeriodButton';
import { SERVICE_PERIODS_COLUMNS } from './servicePeriodsColumns';
import { VoidServicePeriodButton } from './void/VoidServicePeriodButton';

export const ServicePeriodsCard = ({ company }: { company: TCompanyForAdmin }) => {
  const isPending = company.validationStatus === 'pending';
  const isApproved = company.validationStatus === 'approved';
  const hasPeriods = company.servicePeriods.length > 0;
  // Los periodos llegan del más reciente al más antiguo: el último es el primero sin anular (el único que el backend deja anular).
  const lastPeriod = company.servicePeriods.find((period) => !period.voidedAt);
  const rows = useMemo(() => {
    const today = todayIn(company.timeZone);
    return company.servicePeriods.map((period) => ({ ...period, status: getServicePeriodStatus(period, today), companyId: company.id }));
  }, [company.servicePeriods, company.timeZone, company.id]);

  return (
    <Card
      title="Periodos de servicio"
      description="Cada pago registrado: renovaciones y ampliaciones de lugares. Los anulados se conservan tachados."
      action={
        isApproved && hasPeriods && (
          <div className="flex flex-wrap gap-2">
            {lastPeriod && <VoidServicePeriodButton company={company} period={lastPeriod} />}
            <CreateServicePeriodButton company={company} />
          </div>
        )
      }
    >
      {hasPeriods ? (
        <DataTable
          data={rows}
          columns={SERVICE_PERIODS_COLUMNS}
          columnFilters={[{ columnId: 'status', title: 'Estado', options: Object.entries(SERVICE_PERIOD_STATUS).map(([value, { label }]) => ({ label, value })) }]}
          searchKey="note"
          searchPlaceholder="Buscar en las notas…"
          emptyText="No hay periodos con estos filtros."
        />
      ) : (
        <EmptyState
          title="Todavía no hay pagos"
          icon={<HiOutlineCreditCard />}
          action={isApproved ? <CreateServicePeriodButton company={company} /> : isPending && <ApproveCompanyButton company={company} />}
        >
          {isApproved ? 'Registra el primer pago cuando llegue. Si la prueba sigue vigente, empieza al día siguiente de que termine.' : 'Solo se registran pagos de una empresa aprobada: primero el dueño activa su cuenta y tú validas sus datos.'}
        </EmptyState>
      )}
    </Card>
  );
};
