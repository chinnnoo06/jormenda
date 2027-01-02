import { HiOutlineCalendarDays, HiOutlineClipboardDocumentList, HiOutlineCreditCard, HiOutlineStar, HiOutlineUsers } from 'react-icons/hi2';
import { StatCard } from '@/components/dashboard/ui/data-display/StatCard';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { BILLING_CYCLE_LABEL } from '@/utils/data/dashboard/servicePeriodOptions';
import { formatDay, formatLocalDate, todayIn } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import { getServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';

const ENDS_ON_CAPTION: Partial<Record<TCompanyForAdmin['service']['status'], string>> = {
  trial: 'último día de la prueba',
  trial_read_only: 'terminó la prueba (solo consulta)',
  trial_locked: 'terminó la prueba (bloqueada)',
};

export const CompanyStats = ({ company }: { company: TCompanyForAdmin }) => {
  const today = todayIn(company.timeZone);
  const currentPeriod = company.servicePeriods.find((period) => getServicePeriodStatus(period, today) === 'current');
  const { service } = company;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Servicio"
        value={currentPeriod ? `${currentPeriod.seats} lugares` : service.status.startsWith('trial') ? 'Prueba' : '—'}
        caption={currentPeriod ? `${BILLING_CYCLE_LABEL[currentPeriod.billingCycle]} · ${formatMoney(currentPeriod.monthlyPriceCents)} al mes` : 'sin periodo pagado vigente'}
        icon={<HiOutlineCreditCard />}
      />
      <StatCard
        label="Vence"
        value={service.endsOn ? formatLocalDate(service.endsOn) : '—'}
        caption={ENDS_ON_CAPTION[service.status] ?? 'fin del periodo vigente'}
        icon={<HiOutlineCalendarDays />}
      />
      <StatCard
        label="Trabajadores activos"
        value={`${company.activeWorkersCount} de ${company.workerLimit}`}
        caption={company.founderBonus > 0 ? `incluye ${company.founderBonus} lugares de fundadora` : 'los que caben hoy'}
        icon={<HiOutlineUsers />}
      />
      {company.founderSince ? (
        <StatCard label="Fundadora" value={formatLocalDate(company.founderSince)} caption="inicio de su primer periodo" icon={<HiOutlineStar />} />
      ) : (
        <StatCard label="Alta" value={formatDay(company.createdAt)} caption="fecha de registro" icon={<HiOutlineClipboardDocumentList />} />
      )}
    </div>
  );
};
