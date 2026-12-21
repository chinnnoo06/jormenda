import { HiOutlineCalendarDays, HiOutlineClipboardDocumentList, HiOutlineCreditCard, HiOutlineUsers } from 'react-icons/hi2';
import { StatCard } from '@/components/dashboard/ui/data-display/StatCard';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { formatDay, formatLocalDate, todayIn } from '@/utils/formatDate';
import { getServicePeriodStatus } from '@/utils/servicePeriodStatus';

export const CompanyStats = ({ company }: { company: TCompanyForAdmin }) => {
  // El plan contratado es el del periodo que corre hoy.
  const today = todayIn(company.timeZone);
  const currentPeriod = company.servicePeriods.find((period) => getServicePeriodStatus(period, today) === 'current');

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Plan" value={currentPeriod?.plan.name ?? '—'} caption={company.validationStatus === 'approved' ? 'plan contratado' : 'sin aprobar todavía'} icon={<HiOutlineCreditCard />} />
      <StatCard label="Vence" value={company.service?.endsOn ? formatLocalDate(company.service.endsOn) : '—'} caption="fin del periodo vigente" icon={<HiOutlineCalendarDays />} />
      <StatCard label="Trabajadores activos" value={company.activeWorkersCount} caption="con cuenta en la app" icon={<HiOutlineUsers />} />
      <StatCard label="Alta" value={formatDay(company.createdAt)} caption="fecha de registro" icon={<HiOutlineClipboardDocumentList />} />
    </div>
  );
};
