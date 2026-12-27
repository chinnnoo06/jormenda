import type { TBadgeLabel } from '@/types/dashboard/badge';

// Una incidencia no se edita: está vigente o se anuló.
export const INCIDENT_STATUS = {
  current: { label: 'Vigente', tone: 'active' },
  voided: { label: 'Anulada', tone: 'alert' },
} as const satisfies Record<string, TBadgeLabel>;
