import type { TCompanyService } from '@/schemas/company/service-period/service-period.schemas';
import { formatLocalDate } from '@/utils/formatDate';

// Fin del servicio o de la prueba; en la prueba ya terminada, el último día de solo consulta.
export const CompanyEndsOn = ({ service }: { service: TCompanyService }) => {
  if (!service.endsOn) return '—';
  const isTrialEnded = service.status === 'trial_read_only' || service.status === 'trial_locked';

  return (
    <span className="flex flex-col">
      <span className="tabular-nums">{formatLocalDate(service.endsOn)}</span>
      <span className="text-secondary">{service.status === 'trial' ? 'fin de la prueba' : isTrialEnded ? 'terminó la prueba' : 'fin del periodo'}</span>
    </span>
  );
};
