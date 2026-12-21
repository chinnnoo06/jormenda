import { toast } from 'sonner';
import type { TCorrection } from '@/types/correction';
import { ActionButton } from '../ui/buttons/ActionButton';
import { HelpText } from '../ui/form/HelpText';
import { Label } from '../ui/form/Label';
import { Textarea } from '../ui/form/Textarea';
import { Modal } from '../ui/modal/Modal';
import { PUNCH_TYPE } from '@/utils/data/dashboard/punchLabels';

type TRejectCorrectionModalProps = {
  correction: TCorrection | null;
  onClose: () => void;
};

// Rechazar una solicitud: el motivo es obligatorio y lo ve el trabajador tal cual.
export const RejectCorrectionModal = ({ correction, onClose }: TRejectCorrectionModalProps) => (
  <Modal
    open={Boolean(correction)}
    onClose={onClose}
    title="Rechazar la solicitud"
    description={correction && `${correction.workerName} pidió ${PUNCH_TYPE[correction.punchType].toLowerCase()} del ${correction.date} a las ${correction.requestedTime}.`}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton variant="danger" onClick={() => { toast.success("Rechazaste la solicitud", { description: "Le avisamos al trabajador con tu motivo." }); onClose(); }}>Rechazar solicitud</ActionButton>
      </>
    }
  >
    <div className="flex flex-col gap-2">
      <Label htmlFor="reject-correction-reason">Motivo</Label>
      <Textarea id="reject-correction-reason" placeholder="Ej. Llegaste en la segunda unidad, a las 07:40." />
      <HelpText>Obligatorio. Se lo mostramos al trabajador tal cual.</HelpText>
    </div>
  </Modal>
);
