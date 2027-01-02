import type { ReactNode } from 'react';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import type { TTimeRecordsDay } from '@/schemas/workday/time-record/time-record.response.schemas';
import { capitalize } from '@/utils/dashboard/capitalize';
import { cn } from '@/utils/cn';
import { TIME_RECORD_FLAG, TIME_RECORD_STATUS, TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { formatLocalDate, formatLocalDateLong, formatRecordTime } from '@/utils/formatDate';
import { toZonedParts } from '@/utils/zonedTime';
import { Badge } from '../ui/data-display/Badge';
import { SectionTitle } from '../ui/typography/SectionTitle';

type TRecordsDayCardProps = {
  day: TTimeRecordsDay;
  companyTimeZone: string;
  /** Por omisión, la fecha completa («Lunes 11 de enero de 2027»); con título, la fecha va a la derecha. */
  title?: string;
  /** Acciones de cada marca (corregir, ver historial…). */
  renderRecordActions?: (record: TTimeRecord) => ReactNode;
  /** Acciones del día (agregar una marca…). */
  footer?: ReactNode;
};

// Las marcas de un día, incluidas las anuladas (tachadas), con su hora en la zona en que se registraron. Encabezado
// en una línea (el día y, a la derecha, si toda la jornada se anuló) y un renglón por marca: tipo, hora y acciones.
// Una marca de después de la medianoche (turno nocturno, cierre automático) lleva «+1 día»: la jornada es del día de su entrada.
export const RecordsDayCard = ({ day, companyTimeZone, title, renderRecordActions, footer }: TRecordsDayCardProps) => {
  const allVoided = day.records.every((record) => record.isVoided);

  return (
    <section className="flex flex-col overflow-hidden rounded-xl border border-line bg-card text-xs text-main lg:text-sm">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-4 lg:px-6">
        <SectionTitle as="h2" size="card">{title ?? capitalize(formatLocalDateLong(day.localDate))}</SectionTitle>
        {allVoided ? (
          <Badge tone={TIME_RECORD_FLAG.voided.tone}>Jornada anulada</Badge>
        ) : (
          title && <span className="tabular-nums text-secondary">{formatLocalDate(day.localDate)}</span>
        )}
      </header>

      <ul className="flex flex-1 flex-col divide-y divide-line">
        {day.records.map((record) => (
          <li key={record.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 lg:px-6">
            <span className={cn('w-32 lg:w-36', record.isVoided && 'text-secondary line-through')}>{TIME_RECORD_TYPE_LABEL[record.type]}</span>
            <span className="flex flex-wrap items-center gap-2">
              <span className={cn('tabular-nums font-medium', record.isVoided && 'text-secondary line-through')}>
                {formatRecordTime(record.time, record.timeZone, companyTimeZone)}
              </span>
              {toZonedParts(record.time, record.timeZone).date > day.localDate && <span className="text-secondary">+1 día</span>}
              {record.isVoided && !allVoided && <Badge tone={TIME_RECORD_FLAG.voided.tone}>{TIME_RECORD_FLAG.voided.label}</Badge>}
              {record.isCorrected && <Badge tone={TIME_RECORD_FLAG.corrected.tone}>{TIME_RECORD_FLAG.corrected.label}</Badge>}
              {record.status !== 'ok' && <Badge tone={TIME_RECORD_STATUS[record.status].tone}>{TIME_RECORD_STATUS[record.status].label}</Badge>}
            </span>
            {renderRecordActions && !record.isVoided && <span className="ml-auto flex flex-wrap justify-end gap-2">{renderRecordActions(record)}</span>}
          </li>
        ))}
      </ul>

      {footer && <footer className="border-t border-line px-4 py-4 text-secondary lg:px-6">{footer}</footer>}
    </section>
  );
};
