import type { TBadgeLabel } from '@/types/badge';
import type { TPunchFlag, TWorkerCondition, TWorkState } from '@/types/worker';

// Textos y tonos de los estados de un trabajador.

export const WORK_STATE: Record<TWorkState, TBadgeLabel> = {
  working: { label: 'Trabajando', tone: 'active' },
  'on-break': { label: 'En descanso', tone: 'alert' },
  'off-shift': { label: 'Fuera de turno', tone: 'muted' },
};

export const PUNCH_FLAG: Record<TPunchFlag, TBadgeLabel> = {
  'to-review': { label: 'A revisar', tone: 'alert' },
  disagreement: { label: 'En desacuerdo', tone: 'alert' },
};

export const CONDITION: Record<TWorkerCondition, string> = {
  pregnancy: 'Embarazo',
  lactation: 'Lactancia',
};
