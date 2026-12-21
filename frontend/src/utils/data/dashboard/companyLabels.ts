import type { PERSON_TYPES } from '@/schemas/auth/auth.form.schemas';
import type { TBadgeLabel } from '@/types/badge';
import type { TServiceStatus, TValidationStatus } from '@/schemas/company/company.schemas';
import type { TServicePeriodStatus } from '@/utils/servicePeriodStatus';

export const COMPANY_VALIDATION: Record<TValidationStatus, TBadgeLabel> = {
  pending: { label: 'Pendiente', tone: 'alert' },
  approved: { label: 'Aprobada', tone: 'active' },
  rejected: { label: 'Rechazada', tone: 'alert' },
};

export const COMPANY_SERVICE: Record<TServiceStatus, TBadgeLabel> = {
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
