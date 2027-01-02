import { Link } from 'react-router';
import { HiOutlineClock } from 'react-icons/hi2';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import type { TCompanyService } from '@/schemas/company/service-period/service-period.schemas';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';
import { ProgressBar } from '../../ui/feedback/ProgressBar';

const daysLeftText = (days: number) => (days === 0 ? 'hoy' : `en ${days} ${days === 1 ? 'día' : 'días'}`);

const getExpiryText = ({ status, endsOn, graceEndsOn, daysLeft }: TCompanyService) => {
  if (status === 'trial') return `La prueba termina ${daysLeftText(daysLeft ?? 0)}`;
  if (status === 'trial_read_only') return 'Prueba terminada: solo consulta';
  if (status === 'expiring_soon') return daysLeft === 0 ? 'Vence hoy' : `Vence en ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'}`;
  if (status === 'grace') return graceEndsOn ? `En gracia hasta el ${formatLocalDate(graceEndsOn)}` : 'En periodo de gracia';
  if (status === 'expired') return 'Servicio vencido';
  return endsOn ? `Vence el ${formatLocalDate(endsOn)}` : null;
};

// Tarjeta del servicio al pie de la barra lateral del dueño (la barra plegada no la muestra).
export const PlanSidebarCard = () => {
  const { data } = useGetCompanyPlan();

  if (!data) return null;

  const { service, currentPeriod, activeWorkersCount, workerLimit } = data;
  const title = service.status.startsWith('trial') ? 'Prueba gratis' : currentPeriod ? `${currentPeriod.seats} lugares` : 'Sin servicio vigente';
  const expiryText = getExpiryText(service);
  const isWarning = service.status !== 'active' && service.status !== 'trial';

  return (
    <Link
      to="/empresa/ajustes/plan"
      aria-label={`${title}: ${activeWorkersCount} de ${workerLimit} trabajadores${expiryText ? `, ${expiryText.toLowerCase()}` : ''}. Ver plan`}
      className="flex flex-col gap-2 rounded-xl border border-line bg-card p-4 text-xs outline-none transition-colors duration-300 hover:bg-surface focus-visible:bg-surface lg:text-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-main">{title}</span>
        <span className="tabular-nums whitespace-nowrap text-secondary">
          {activeWorkersCount} de {workerLimit}
        </span>
      </div>
      <ProgressBar value={workerLimit ? Math.min((activeWorkersCount / workerLimit) * 100, 100) : 100} tone="brand" label="Trabajadores activos contra los lugares" />
      {expiryText && (
        <span className={cn('flex items-center gap-2', isWarning ? 'text-warning' : 'text-secondary')}>
          <HiOutlineClock className="size-4 shrink-0 lg:size-4.5" aria-hidden />
          {expiryText}
        </span>
      )}
    </Link>
  );
};
