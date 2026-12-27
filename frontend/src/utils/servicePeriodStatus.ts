import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';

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
