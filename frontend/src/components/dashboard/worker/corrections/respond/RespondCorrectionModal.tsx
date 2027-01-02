import type { TCorrection, TCorrectionResponse } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { formatRecordTime } from '@/utils/formatDate';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { MyCorrectionTimeChange } from '../MyCorrectionTimeChange';
import { RespondCorrectionForm } from './RespondCorrectionForm';

type TRespondCorrectionModalProps = {
  correction: TCorrection;
  response: TCorrectionResponse;
  open: boolean;
  onClose: () => void;
};

const MODAL_TEXT: Record<TCorrectionResponse, { title: string; description: string }> = {
  accept: {
    title: 'Aceptar',
    description: 'Confirmas que el cambio de tu patrón es correcto. Ya está aplicado en tus registros.',
  },
  dispute: {
    title: 'Impugnar',
    description:
      'El cambio ya está aplicado y se queda así, pero tu marca queda señalada «en desacuerdo» para siempre, con la hora original y la corregida a la vista. Tu patrón recibe un aviso.',
  },
};

// Si su patrón aprobó su solicitud con otra hora, también se muestra la que pidió.
const RequestedTime = ({ correction }: { correction: TCorrection }) => {
  const { data: session } = useGetWorkerMe();
  const { source, requestedTime, appliedTime, requestedEndTime, appliedEndTime, timeZone } = correction;
  if (source !== 'worker_request' || !requestedTime) return null;
  if (requestedTime === appliedTime && requestedEndTime === appliedEndTime) return null;

  const time = (iso: string) => formatRecordTime(iso, timeZone, session?.company.timeZone ?? timeZone);

  return (
    <p className="tabular-nums text-secondary">
      Pediste: {time(requestedTime)}
      {requestedEndTime && ` · salida ${time(requestedEndTime)}`}
    </p>
  );
};

export const RespondCorrectionModal = ({ correction, response, open, onClose }: TRespondCorrectionModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title={`${MODAL_TEXT[response].title}: ${CORRECTION_KIND[correction.kind].toLowerCase()}`}
    description={`${correctionTarget(correction)}. ${MODAL_TEXT[response].description}`}
  >
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 text-xs lg:text-sm">
        <MyCorrectionTimeChange correction={correction} />
        <RequestedTime correction={correction} />
        <p>
          Motivo: {correction.reason.name}
          {correction.note && <span className="text-secondary"> · «{correction.note}»</span>}
        </p>
      </div>
      <RespondCorrectionForm correction={correction} response={response} onSuccess={onClose} onCancel={onClose} />
    </div>
  </Modal>
);
