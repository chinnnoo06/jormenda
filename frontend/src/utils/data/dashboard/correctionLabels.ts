import type { TCorrectionKind, TCorrectionStatus } from '@/types/correction';
import type { TBadgeLabel } from '@/types/badge';

export const CORRECTION_STATUS: Record<TCorrectionStatus, TBadgeLabel> = {
  pending: { label: 'Pendiente', tone: 'alert' },
  approved: { label: 'Aprobada', tone: 'active' },
  rejected: { label: 'Rechazada', tone: 'muted' },
  awaiting: { label: 'Esperando respuesta', tone: 'alert' },
  accepted: { label: 'Aceptada', tone: 'active' },
  disputed: { label: 'Impugnada', tone: 'alert' },
};

export const CORRECTION_KIND: Record<TCorrectionKind, string> = {
  'change-time': 'Cambiar hora',
  'add-punch': 'Agregar marca',
  'add-workday': 'Agregar jornada completa',
};
