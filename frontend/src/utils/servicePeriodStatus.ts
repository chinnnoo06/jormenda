import type { TServicePeriod } from '@/schemas/company/service-period/service-period.schemas';

export type TServicePeriodStatus = 'current' | 'scheduled' | 'ended' | 'voided';

// El estado de un periodo no viene del backend: sale de sus fechas (fechas locales de la empresa; «today» en su zona horaria).
// Fin efectivo = endedEarlyOn ?? endDate (ambos inclusive).
export const getServicePeriodStatus = (period: TServicePeriod, today: string): TServicePeriodStatus => {
  if (period.voidedAt) return 'voided';
  if (today > (period.endedEarlyOn ?? period.endDate)) return 'ended';
  if (period.startDate > today) return 'scheduled';
  return 'current';
};
