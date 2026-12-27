import type { TPlan } from '@/schemas/company/plan/plan.schemas';
import { formatMoney } from '../../formatMoney';

// Meses que se pueden contratar en un periodo (1 a 36, igual que el backend).
export const MONTH_OPTIONS = Array.from({ length: 36 }, (_, index) => ({ value: String(index + 1), label: `${index + 1} ${index === 0 ? 'mes' : 'meses'}` }));

export const getPlanOptionLabel = (plan: TPlan) => `${plan.name} · hasta ${plan.workerLimit} · ${formatMoney(plan.monthlyPriceCents)} al mes`;

export const SERVICE_PERIOD_TYPE_OPTIONS = [
  { value: 'renewal', title: 'Renovación' },
  { value: 'plan_change', title: 'Cambio de plan' },
];
