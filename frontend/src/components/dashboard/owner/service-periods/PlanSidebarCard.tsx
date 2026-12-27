import { Link } from 'react-router';
import { HiOutlineClock } from 'react-icons/hi2';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import type { TCompanyService } from '@/schemas/company/service-period/service-period.schemas';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';
import { ProgressBar } from '../../ui/feedback/ProgressBar';
import { FOCUS_RING } from '../../ui/styles';

const getExpiryText = ({ status, endsOn, graceEndsOn, daysLeft }: TCompanyService) => {
  if (status === 'expiring_soon') return daysLeft === 0 ? 'Vence hoy' : `Vence en ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'}`;
  if (status === 'grace') return graceEndsOn ? `En gracia hasta el ${formatLocalDate(graceEndsOn)}` : 'En periodo de gracia';
  if (status === 'expired') return 'Servicio vencido';
  return endsOn ? `Vence el ${formatLocalDate(endsOn)}` : null;
};

// Tarjeta del plan al pie de la barra lateral del dueño (la barra plegada no la muestra).
export const PlanSidebarCard = () => {
  const { data } = useGetCompanyPlan();

  if (!data) return null;

  const { plan, service, activeWorkersCount } = data;
  const planName = plan ? `Plan ${plan.name}` : 'Sin plan vigente';
  const expiryText = getExpiryText(service);
  const isWarning = service.status !== 'active';

  return (
    <Link
      to="/empresa/ajustes/plan"
      aria-label={`${planName}${plan ? `: ${activeWorkersCount} de ${plan.workerLimit} trabajadores` : ''}${expiryText ? `, ${expiryText.toLowerCase()}` : ''}. Ver plan`}
      className={cn('flex flex-col gap-2 rounded-xl border border-line bg-card p-4 text-xs transition-colors duration-300 hover:bg-surface lg:text-sm', FOCUS_RING)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-main">{planName}</span>
        {plan && (
          <span className="tabular-nums whitespace-nowrap text-secondary">
            {activeWorkersCount} de {plan.workerLimit}
          </span>
        )}
      </div>
      {plan && (
        <ProgressBar value={Math.min((activeWorkersCount / plan.workerLimit) * 100, 100)} tone="brand" label="Trabajadores activos contra el límite del plan" />
      )}
      {expiryText && (
        <span className={cn('flex items-center gap-2', isWarning ? 'text-warning' : 'text-secondary')}>
          <HiOutlineClock className="size-4 shrink-0 lg:size-4.5" aria-hidden />
          {expiryText}
        </span>
      )}
    </Link>
  );
};
