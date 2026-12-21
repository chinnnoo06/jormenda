import type { TAuditLogForAdmin } from '@/schemas/audit-log/auditLog.schemas';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/catalogs';
import { formatLocalDate } from '@/utils/formatDate';

type TAuditValue = TAuditLogForAdmin['oldValue'];

const text = (value: TAuditValue, key: string) => {
  const field = value?.[key];
  return typeof field === 'string' ? field : undefined;
};

const timeZoneLabel = (value: string | undefined) => MEXICO_TIME_ZONES.find((zone) => zone.value === value)?.label ?? value;

// Lo programado del inicio de semana: { weekStartDay, effectiveFrom } o null si no había cambio.
const scheduledWeekStart = (value: TAuditValue) => {
  const scheduled = value?.scheduledWeekStart as { weekStartDay?: string; effectiveFrom?: string } | null | undefined;
  if (!scheduled?.weekStartDay || !scheduled.effectiveFrom) return undefined;

  const day = WEEK_DAY_OPTIONS.find((option) => option.value === scheduled.weekStartDay)?.label ?? scheduled.weekStartDay;
  return `${day} desde el ${formatLocalDate(scheduled.effectiveFrom)}`;
};

type TAuditDescription = {
  detail: string;
  before?: string;
  after?: string;
};

// El detalle de una entrada de la bitácora del admin, a partir de los valores guardados.
export const describeAuditLog = ({ action, oldValue, newValue, reason }: TAuditLogForAdmin): TAuditDescription => {
  const reasonText = reason ? `Motivo: ${reason}` : '';
  const describe = (detail: string, change?: Pick<TAuditDescription, 'before' | 'after'>): TAuditDescription => ({
    detail: [detail, reasonText].filter(Boolean).join(' '),
    ...change,
  });

  switch (action) {
    case 'update_legal_name':
      return describe('', { before: text(oldValue, 'legalName'), after: text(newValue, 'legalName') });
    case 'update_service_period_note':
      return describe('', { before: text(oldValue, 'note') ?? '—', after: text(newValue, 'note') ?? '—' });
    case 'update_company': {
      const changed = [newValue?.timeZone !== undefined && 'la zona horaria', newValue?.industryId !== undefined && 'el giro'].filter(Boolean);
      const onlyTimeZone = newValue?.timeZone !== undefined && newValue?.industryId === undefined;
      return describe(
        changed.length ? `Cambió ${changed.join(' y ')}.` : '',
        onlyTimeZone ? { before: timeZoneLabel(text(oldValue, 'timeZone')), after: timeZoneLabel(text(newValue, 'timeZone')) } : undefined,
      );
    }
    case 'update_week_start': {
      const after = scheduledWeekStart(newValue);
      return describe(after ? '' : 'Canceló el cambio programado.', after ? { before: scheduledWeekStart(oldValue), after } : undefined);
    }
    default:
      return describe('');
  }
};
