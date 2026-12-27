import type { TAuditLog } from '@/schemas/audit-log/auditLog.schemas';
import { TIME_RECORD_TYPES, type TTimeRecordType } from '@/schemas/workday/time-record/time-record.schemas';
import { WORKER_FIELD_LABEL } from '@/utils/data/dashboard/auditLogLabels';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { CONDITION } from '@/utils/data/dashboard/workerLabels';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { formatLocalDate, formatRecordTime } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';

type TAuditValue = TAuditLog['oldValue'];

const text = (value: TAuditValue, key: string) => {
  const field = value?.[key];
  return typeof field === 'string' ? field : undefined;
};

const number = (value: TAuditValue, key: string) => {
  const field = value?.[key];
  return typeof field === 'number' ? field : undefined;
};

const date = (value: TAuditValue, key: string) => {
  const field = text(value, key);
  return field ? formatLocalDate(field) : undefined;
};

const timeZoneLabel = (value: string | undefined) => MEXICO_TIME_ZONES.find((zone) => zone.value === value)?.label ?? value;

const weekDayLabel = (value: string | undefined) => WEEK_DAY_OPTIONS.find((option) => option.value === value)?.label ?? value;

const conditionLabel = (value: string | undefined) => (value === 'pregnancy' || value === 'lactation' ? CONDITION[value] : value);

const isTimeRecordType = (value: string | undefined): value is TTimeRecordType => TIME_RECORD_TYPES.some((type) => type === value);

const recordTypeLabel = (value: string | undefined) => (isTimeRecordType(value) ? TIME_RECORD_TYPE_LABEL[value] : value);

const period = (start: string | undefined, end: string | undefined) => {
  if (!end) return `desde el ${start}`;
  return end === start ? `el ${start}` : `del ${start} al ${end}`;
};

const joinFields = (fields: string[]) => (fields.length > 1 ? `${fields.slice(0, -1).join(', ')} y ${fields[fields.length - 1]}` : fields[0]);

// Lo programado del inicio de semana: { weekStartDay, effectiveFrom } o null si no había cambio.
const scheduledWeekStart = (value: TAuditValue) => {
  const scheduled = value?.scheduledWeekStart as { weekStartDay?: string; effectiveFrom?: string } | null | undefined;
  if (!scheduled?.weekStartDay || !scheduled.effectiveFrom) return undefined;

  return `${weekDayLabel(scheduled.weekStartDay)} desde el ${formatLocalDate(scheduled.effectiveFrom)}`;
};

// Un valor de un campo del trabajador, listo para mostrar.
const workerFieldValue = (value: TAuditValue, field: string) => {
  if (field === 'birthDate' || field === 'hireDate') return date(value, field) ?? '—';
  if (field === 'startTime' || field === 'endTime') return text(value, field)?.slice(0, 5) ?? '—';
  if (field === 'restDay') return weekDayLabel(text(value, field)) ?? '—';
  return text(value, field) ?? '—';
};

type TAuditDescription = {
  detail: string;
  before?: string;
  after?: string;
};

// El detalle de una entrada de la bitácora, a partir de los valores guardados. Las horas de las marcas, en la zona de la
// corrección (guardada desde el 2026-12-22; en las anteriores, la de la empresa), con su nombre si la empresa ya tiene otra.
export const describeAuditLog = ({ action, oldValue, newValue, reason }: TAuditLog, companyTimeZone?: string): TAuditDescription => {
  const reasonText = reason ? `Motivo: ${reason}` : '';
  const describe = (detail: string, change?: Pick<TAuditDescription, 'before' | 'after'>): TAuditDescription => ({
    detail: [detail, reasonText].filter(Boolean).join(' '),
    ...change,
  });
  const timeZone = text(newValue, 'timeZone') ?? companyTimeZone;
  const time = (value: TAuditValue, key: string) => {
    const field = text(value, key);
    return field && timeZone && companyTimeZone ? formatRecordTime(field, timeZone, companyTimeZone) : undefined;
  };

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
    case 'update_worker': {
      const fields = Object.keys(newValue ?? {}).filter((field) => WORKER_FIELD_LABEL[field]);
      if (fields.length === 1) {
        return describe(`Cambió ${WORKER_FIELD_LABEL[fields[0]]}.`, { before: workerFieldValue(oldValue, fields[0]), after: workerFieldValue(newValue, fields[0]) });
      }
      return describe(fields.length ? `Cambió ${joinFields(fields.map((field) => WORKER_FIELD_LABEL[field]))}.` : '');
    }
    case 'deactivate_worker': {
      const terminationDate = date(newValue, 'terminationDate');
      return describe(terminationDate ? `Fecha de baja: ${terminationDate}.` : '');
    }
    case 'reactivate_worker': {
      const terminationDate = date(oldValue, 'terminationDate');
      return describe(terminationDate ? `Tenía fecha de baja del ${terminationDate}.` : '');
    }
    case 'start_worker_condition':
      return describe(`${conditionLabel(text(newValue, 'type'))} ${period(date(newValue, 'startDate'), date(newValue, 'endDate'))}.`);
    case 'end_worker_condition':
      return describe('Fin de la condición.', { before: date(oldValue, 'endDate') ?? 'Sin fecha de fin', after: date(newValue, 'endDate') });
    case 'update_worker_condition': {
      const type = conditionLabel(text(newValue, 'type'));
      return describe(type ? `Cambió el tipo a ${type.toLowerCase()}.` : 'Cambió las fechas o la modalidad.');
    }
    case 'apply_correction': {
      const day = date(newValue, 'localDate');
      if (newValue?.isVoided === true) return describe(`Anuló la jornada del ${day}.`);

      const recordType = recordTypeLabel(text(newValue, 'recordType'));
      const endTime = time(newValue, 'endTime');
      if (endTime) return describe(`Agregó la jornada del ${day}.`, { after: `${time(newValue, 'time')} a ${endTime}` });

      return describe(`${recordType} del ${day}.`, { before: time(oldValue, 'time') ?? 'Sin marca', after: time(newValue, 'time') });
    }
    case 'update_weekly_salary': {
      const before = number(oldValue, 'dailySalaryCents');
      const after = number(newValue, 'dailySalaryCents');
      return describe(`Salario diario de la semana del ${date(newValue, 'weekStartDate')}.`, {
        before: before !== undefined ? formatMoney(before) : 'Sin capturar',
        after: after !== undefined ? formatMoney(after) : undefined,
      });
    }
    case 'create_incident': {
      const note = text(newValue, 'note');
      return describe([`${text(newValue, 'incidentType')} ${period(date(newValue, 'startDate'), date(newValue, 'endDate'))}.`, note].filter(Boolean).join(' '));
    }
    default:
      return describe('');
  }
};
