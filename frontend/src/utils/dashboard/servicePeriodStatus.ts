import type { TServicePeriodForAdmin, TServiceStatus } from '@/schemas/company/service-period/service-period.schemas';

export type TServicePeriodStatus = 'current' | 'scheduled' | 'ended' | 'voided';

// El estado de un periodo (del admin o del dueño, que no trae anulados) no viene del backend: sale de sus fechas (fechas locales de la empresa; «today» en su zona horaria).
// Fin efectivo = endedEarlyOn ?? endDate (ambos inclusive).
type TPeriodDates = Pick<TServicePeriodForAdmin, 'startDate' | 'endDate' | 'endedEarlyOn'> & { voidedAt?: string | null };

export const getServicePeriodStatus = (period: TPeriodDates, today: string): TServicePeriodStatus => {
  if (period.voidedAt) return 'voided';
  if (today > (period.endedEarlyOn ?? period.endDate)) return 'ended';
  if (period.startDate > today) return 'scheduled';
  return 'current';
};

// Con la prueba terminada o el servicio vencido se consulta y exporta, pero no se crea, edita ni marca nada.
export const isReadOnlyService = (status: TServiceStatus) => status === 'expired' || status === 'trial_read_only';

// En la prueba, un pago ya registrado es el primer periodo, que empieza al terminar la prueba (el dueño no ve los anulados).
export const getScheduledFirstPeriod = <T extends { startDate: string }>(status: TServiceStatus, periods: T[]): T | null =>
  status === 'trial' && periods.length > 0 ? [...periods].sort((a, b) => a.startDate.localeCompare(b.startDate))[0] : null;
