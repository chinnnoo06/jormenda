import { HiOutlineBuildingOffice2, HiOutlineUser } from 'react-icons/hi2';
import type { TBadgeLabel } from '@/types/dashboard/badge';
import type { PERSON_TYPES, TValidationStatus } from '@/schemas/company/company.schemas';
import type { TServiceStatus } from '@/schemas/company/service-period/service-period.schemas';
import type { TServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';

export const COMPANY_VALIDATION: Record<TValidationStatus, TBadgeLabel> = {
  not_submitted: { label: 'Sin enviar', tone: 'muted' },
  pending: { label: 'Pendiente', tone: 'alert' },
  approved: { label: 'Aprobada', tone: 'active' },
  rejected: { label: 'Rechazada', tone: 'alert' },
};

export const COMPANY_SERVICE: Record<TServiceStatus, TBadgeLabel> = {
  trial: { label: 'En prueba', tone: 'active' },
  trial_read_only: { label: 'Prueba terminada', tone: 'alert' },
  trial_locked: { label: 'Prueba bloqueada', tone: 'alert' },
  active: { label: 'Vigente', tone: 'active' },
  expiring_soon: { label: 'Por vencer', tone: 'alert' },
  grace: { label: 'En gracia', tone: 'alert' },
  expired: { label: 'Vencido', tone: 'alert' },
  suspended: { label: 'Suspendida', tone: 'alert' },
};

export const SERVICE_PERIOD_STATUS: Record<TServicePeriodStatus, TBadgeLabel> = {
  current: { label: 'Vigente', tone: 'active' },
  scheduled: { label: 'Programado', tone: 'muted' },
  ended: { label: 'Concluido', tone: 'muted' },
  voided: { label: 'Anulado', tone: 'alert' },
};

export const PERSON_TYPE_LABEL: Record<(typeof PERSON_TYPES)[number], string> = { legal_entity: 'Persona moral', individual: 'Persona física' };

export const PERSON_TYPE_OPTIONS = [
  { value: 'legal_entity', title: 'Persona moral', detail: 'S.A., S. de R.L., etc.', icon: HiOutlineBuildingOffice2 },
  { value: 'individual', title: 'Persona física', detail: 'Con actividad empresarial', icon: HiOutlineUser },
];
