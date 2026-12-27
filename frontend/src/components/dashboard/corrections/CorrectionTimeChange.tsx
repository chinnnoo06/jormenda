import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { formatRecordTime } from '@/utils/formatDate';

type TCorrectionTimeChangeProps = {
  correction: TCorrection;
  companyTimeZone: string;
};

// Qué cambia la corrección: la hora anterior tachada y la nueva (la aplicada o, si no, la pedida), en la zona de la
// corrección. Una jornada completa suma su salida; anular una jornada no lleva hora. Si se aprobó con otra hora, también
// la pedida, para que se vea qué cambió el patrón.
export const CorrectionTimeChange = ({ correction, companyTimeZone }: TCorrectionTimeChangeProps) => {
  if (correction.kind === 'void_workday') return <span className="text-secondary">Toda la jornada</span>;

  const time = (iso: string | null) => (iso ? formatRecordTime(iso, correction.timeZone, companyTimeZone) : null);
  const previous = time(correction.previousTime);
  const next = time(correction.appliedTime ?? correction.requestedTime);
  const end = time(correction.appliedEndTime ?? correction.requestedEndTime);
  const requested = correction.appliedTime ? time(correction.requestedTime) : null;
  const requestedEnd = correction.appliedEndTime ? time(correction.requestedEndTime) : null;
  const changedOnApproval = (requested !== null && requested !== next) || (requestedEnd !== null && requestedEnd !== end);

  return (
    <span className="tabular-nums inline-flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        {previous && <span className="text-secondary line-through">{previous}</span>}
        {previous && next && <span className="text-secondary" aria-hidden>→</span>}
        {next && <span className="font-medium">{next}</span>}
      </span>
      {end && <span className="text-secondary">· salida {end}</span>}
      {changedOnApproval && (
        <span className="text-secondary">
          (pedida {requested}{requestedEnd ? ` · salida ${requestedEnd}` : ''})
        </span>
      )}
    </span>
  );
};
