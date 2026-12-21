import { toast } from 'sonner';
import type { TCorrection } from '@/types/correction';
import { ActionButton } from '../ui/buttons/ActionButton';
import { HelpText } from '../ui/form/HelpText';
import { Input } from '../ui/form/Input';
import { Label } from '../ui/form/Label';
import { OptionCards } from '../ui/form/OptionCards';
import { Modal } from '../ui/modal/Modal';
import { PUNCH_TYPE } from '@/utils/data/dashboard/punchLabels';

type TApproveCorrectionModalProps = {
  correction: TCorrection | null;
  onClose: () => void;
};

// Aprobar una solicitud con la hora pedida u otra hora.
export const ApproveCorrectionModal = ({ correction, onClose }: TApproveCorrectionModalProps) => (
  <Modal
    open={Boolean(correction)}
    onClose={onClose}
    title="Aprobar la solicitud"
    description={correction && `${correction.workerName} pidió ${PUNCH_TYPE[correction.punchType].toLowerCase()} del ${correction.date} a las ${correction.requestedTime}.`}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={() => { toast.success('Aprobaste la corrección', { description: 'Ya se refleja en su registro y le avisamos.' }); onClose(); }}>Aprobar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      <OptionCards
        legend="¿Con qué hora?"
        name="approveTime"
        options={[
          { value: 'requested', title: `La que pidió (${correction?.requestedTime ?? ''})` },
          { value: 'other', title: 'Otra hora' },
        ]}
      />
      <div className="flex flex-col gap-2">
        <Label htmlFor="approve-other-time">Otra hora</Label>
        <Input id="approve-other-time" type="time" />
        <HelpText>Solo si elegiste «Otra hora». El trabajador podrá aceptarla o impugnarla.</HelpText>
      </div>
    </div>
  </Modal>
);
