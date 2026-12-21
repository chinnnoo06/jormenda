import { Link } from 'react-router';
import { HiOutlineClock } from 'react-icons/hi2';
import { PLAN } from '@/utils/data/company';
import { cn } from '@/utils/cn';
import { ProgressBar } from '../ui/feedback/ProgressBar';
import { FOCUS_RING } from '../ui/styles';

// Tarjeta del plan al pie de la barra lateral del dueño (la barra plegada no la muestra).
export const PlanSidebarCard = () => (
  <Link
    to="/empresa/plan"
    aria-label={`Plan ${PLAN.name}: ${PLAN.activeWorkers} de ${PLAN.workerLimit} trabajadores, vence en ${PLAN.daysLeft} días. Ver plan`}
    className={cn('flex flex-col gap-2 rounded-xl border border-line bg-card p-4 text-xs transition-colors duration-300 hover:bg-surface lg:text-sm', FOCUS_RING)}
  >
    <div className="flex items-center justify-between gap-2">
      <span className="font-medium text-main">Plan {PLAN.name}</span>
      <span className="cifra whitespace-nowrap text-secondary">
        {PLAN.activeWorkers} de {PLAN.workerLimit}
      </span>
    </div>
    <ProgressBar value={(PLAN.activeWorkers / PLAN.workerLimit) * 100} tone="brand" label="Trabajadores activos contra el límite del plan" />
    <span className="flex items-center gap-2 text-warning">
      <HiOutlineClock className="size-4 shrink-0 lg:size-4.5" aria-hidden />
      Vence en {PLAN.daysLeft} días
    </span>
  </Link>
);
