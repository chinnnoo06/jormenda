import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { CreateConditionForm } from './CreateConditionForm';

type TCreateConditionModalProps = {
  workerId: string;
  open: boolean;
  onClose: () => void;
};

export const CreateConditionModal = ({ workerId, open, onClose }: TCreateConditionModalProps) => (
  <Modal open={open} onClose={onClose} title="Registrar embarazo o lactancia" description="También puedes capturar un periodo pasado, mientras no se encime con otro.">
    <CreateConditionForm workerId={workerId} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
