import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { CorrectionRequestSummary } from '../CorrectionRequestSummary';
import { RejectCorrectionForm } from './RejectCorrectionForm';

type TRejectCorrectionModalProps = {
  correction: TCorrection;
  open: boolean;
  onClose: () => void;
};

export const RejectCorrectionModal = ({ correction, open, onClose }: TRejectCorrectionModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title={`Rechazar: ${CORRECTION_KIND[correction.kind].toLowerCase()}`}
    description={`${correction.worker.fullName} · ${correctionTarget(correction)}. No cambia nada en sus registros; recibe un aviso con el motivo.`}
  >
    <div className="flex flex-col gap-4">
      <CorrectionRequestSummary correction={correction} />
      <RejectCorrectionForm correction={correction} onSuccess={onClose} onCancel={onClose} />
    </div>
  </Modal>
);
