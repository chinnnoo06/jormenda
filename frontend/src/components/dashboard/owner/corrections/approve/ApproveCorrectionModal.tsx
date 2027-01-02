import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { CorrectionRequestSummary } from '../CorrectionRequestSummary';
import { ApproveCorrectionForm } from './ApproveCorrectionForm';
import { ApproveVoidCorrectionForm } from './ApproveVoidCorrectionForm';
import { ApproveWorkdayCorrectionForm } from './ApproveWorkdayCorrectionForm';

type TApproveCorrectionModalProps = {
  correction: TCorrection;
  open: boolean;
  onClose: () => void;
};

const DESCRIPTION = {
  void: 'Se anula completa: entrada, descansos y salida. Sus marcas se siguen viendo, pero ya no cuentan. No se puede deshacer.',
  time: 'Con la hora que pidió se aprueba tal cual. Si la cambias, se aplica de inmediato y el trabajador la acepta o la impugna.',
} as const;

// Un formulario por tipo: hora (cambiar hora o agregar marca), jornada completa (entrada y salida) o anular (sin hora).
export const ApproveCorrectionModal = ({ correction, open, onClose }: TApproveCorrectionModalProps) => {
  const isVoid = correction.kind === 'void_workday';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Aprobar: ${CORRECTION_KIND[correction.kind].toLowerCase()}`}
      description={`${correction.worker.fullName} · ${correctionTarget(correction)}. ${DESCRIPTION[isVoid ? 'void' : 'time']}`}
    >
      <div className="flex flex-col gap-4">
        <CorrectionRequestSummary correction={correction} />
        {isVoid ? (
          <ApproveVoidCorrectionForm correction={correction} onSuccess={onClose} onCancel={onClose} />
        ) : correction.kind === 'add_workday' ? (
          <ApproveWorkdayCorrectionForm correction={correction} onSuccess={onClose} onCancel={onClose} />
        ) : (
          <ApproveCorrectionForm correction={correction} onSuccess={onClose} onCancel={onClose} />
        )}
      </div>
    </Modal>
  );
};
