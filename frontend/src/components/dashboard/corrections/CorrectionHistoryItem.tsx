import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND, CORRECTION_SOURCE, CORRECTION_STATUS } from '@/utils/data/dashboard/correctionLabels';
import { formatDateTime, formatRecordTime } from '@/utils/formatDate';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';

type TCorrectionHistoryItemProps = {
  correction: TCorrection;
  companyTimeZone: string;
  /** Quién lo ve: el trabajador lee «Tu comentario». */
  audience?: 'owner' | 'worker';
};

// Una corrección: qué cambió (en la zona de la marca), por qué y cómo se resolvió.
export const CorrectionHistoryItem = ({ correction, companyTimeZone, audience = 'owner' }: TCorrectionHistoryItemProps) => {
  const time = (iso: string | null) => (iso ? formatRecordTime(iso, correction.timeZone, companyTimeZone) : null);
  const newTime = time(correction.appliedTime ?? correction.requestedTime);
  const newEndTime = time(correction.appliedEndTime ?? correction.requestedEndTime);
  const previous = time(correction.previousTime);

  return (
    <li className="flex flex-col gap-2 rounded-xl border border-line p-4 text-xs lg:text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-medium">{CORRECTION_KIND[correction.kind]}</span>
        <Badge tone={CORRECTION_STATUS[correction.status].tone}>{CORRECTION_STATUS[correction.status].label}</Badge>
      </div>
      <p className="text-secondary">
        {CORRECTION_SOURCE[correction.source]} · <span className="tabular-nums">{formatDateTime(correction.createdAt)}</span>
      </p>
      {correction.kind !== 'void_workday' && (newTime || previous) && (
        <p className="tabular-nums inline-flex w-fit flex-wrap items-center gap-2 rounded-xl bg-surface px-2 py-2">
          {previous && <span className="text-secondary line-through">{previous}</span>}
          {previous && newTime && <span className="text-secondary" aria-hidden>→</span>}
          {newTime && <span className="font-medium">{newTime}</span>}
          {newEndTime && <span className="text-secondary">· salida {newEndTime}</span>}
        </p>
      )}
      <p>Motivo: {correction.reason.name}{correction.note && ` · «${correction.note}»`}</p>
      {correction.rejectionReason && <p className="text-secondary">Motivo del rechazo: {correction.rejectionReason}</p>}
      {correction.responseComment && <p className="text-secondary">{audience === 'worker' ? 'Tu comentario' : 'Comentario del trabajador'}: «{correction.responseComment}»</p>}
    </li>
  );
};
