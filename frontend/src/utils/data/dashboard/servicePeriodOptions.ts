import type { TBillingCycle, TServicePeriodType } from '@/schemas/company/service-period/service-period.schemas';

// Meses de un periodo mensual (1 a 36) y anual (12, 24 o 36), igual que el backend.
export const MONTHLY_MONTH_OPTIONS = Array.from({ length: 36 }, (_, index) => ({ value: String(index + 1), label: `${index + 1} ${index === 0 ? 'mes' : 'meses'}` }));
export const ANNUAL_MONTH_OPTIONS = [12, 24, 36].map((months) => ({ value: String(months), label: `${months / 12} ${months === 12 ? 'año' : 'años'} (${months} meses)` }));

export const SERVICE_PERIOD_TYPE_OPTIONS = [
  { value: 'renewal', title: 'Renovación', detail: 'Alta o renovación del servicio' },
  { value: 'expansion', title: 'Ampliación', detail: 'Más lugares hasta el mismo fin' },
];

export const SERVICE_PERIOD_TYPE_LABEL: Record<TServicePeriodType, string> = { renewal: 'Renovación', expansion: 'Ampliación' };
export const BILLING_CYCLE_LABEL: Record<TBillingCycle, string> = { monthly: 'Mensual', annual: 'Anual' };
