import type { TBadgeLabel } from '@/types/dashboard/badge';
import type { TWorkdayKind } from '@/schemas/workday/daily-summary/daily-summary.schemas';

// Tipo real del día (art. 60 LFT).
export const WORKDAY_KIND: Record<TWorkdayKind, string> = {
  day: 'Diurna',
  mixed: 'Mixta',
  night: 'Nocturna',
};

// Etiquetas de un día del resumen semanal.
export const SUMMARY_DAY_FLAG = {
  open: { label: 'En curso', tone: 'active' },
  needsReview: { label: 'A revisar', tone: 'alert' },
  restDayWorked: { label: 'Descanso trabajado', tone: 'alert' },
} as const satisfies Record<string, TBadgeLabel>;
