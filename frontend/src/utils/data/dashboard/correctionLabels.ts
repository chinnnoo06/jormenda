import type { TCorrectionKind, TCorrectionSource, TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import type { TBadgeLabel } from '@/types/dashboard/badge';

export const CORRECTION_STATUS: Record<TCorrectionStatus, TBadgeLabel> = {
  pending: { label: 'Pendiente', tone: 'alert' },
  approved: { label: 'Aprobada', tone: 'active' },
  rejected: { label: 'Rechazada', tone: 'muted' },
  awaiting_response: { label: 'Esperando respuesta', tone: 'alert' },
  accepted: { label: 'Aceptada', tone: 'active' },
  disputed: { label: 'Impugnada', tone: 'alert' },
};

export const CORRECTION_KIND: Record<TCorrectionKind, string> = {
  change_time: 'Cambiar hora',
  add_record: 'Agregar marca',
  add_workday: 'Agregar jornada completa',
  void_workday: 'Anular jornada',
};

export const CORRECTION_SOURCE: Record<TCorrectionSource, string> = {
  worker_request: 'Solicitud del trabajador',
  owner_correction: 'Corrección del patrón',
};

// Lo mismo, como lo lee el trabajador.
export const CORRECTION_SOURCE_FOR_WORKER: Record<TCorrectionSource, string> = {
  worker_request: 'Tu solicitud',
  owner_correction: 'Cambio de tu patrón',
};
