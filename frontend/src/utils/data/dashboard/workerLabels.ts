import type { TBadgeLabel } from '@/types/dashboard/badge';
import type { TLactationModality, TWorkerConditionType } from '@/schemas/user/worker/condition/condition.schemas';
import type { TWorkerAccountStatus, TWorkerStatus } from '@/schemas/user/worker/worker.schemas';

// Textos y tonos de los estados de un trabajador.

export const CONDITION: Record<TWorkerConditionType, string> = {
  pregnancy: 'Embarazo',
  lactation: 'Lactancia',
};

// Art. 170, fr. IV.
export const LACTATION_MODALITY: Record<TLactationModality, string> = {
  two_breaks: 'Dos reposos de media hora',
  reduced_hour: 'Jornada reducida una hora',
};

export const WORKER_STATUS: Record<TWorkerStatus, TBadgeLabel> = {
  active: { label: 'Activo', tone: 'active' },
  inactive: { label: 'De baja', tone: 'muted' },
};

export const WORKER_ACCOUNT: Record<TWorkerAccountStatus, TBadgeLabel> = {
  activated: { label: 'Activo', tone: 'active' },
  pending: { label: 'Sin activar', tone: 'alert' },
};

export const MINOR_TAG: TBadgeLabel = { label: 'Menor de edad', tone: 'primary' };

export const CONDITION_STATUS = {
  current: { label: 'Vigente', tone: 'active' },
  ended: { label: 'Terminada', tone: 'muted' },
} as const satisfies Record<string, TBadgeLabel>;
