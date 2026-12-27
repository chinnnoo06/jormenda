import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { EndConditionForm } from './EndConditionForm';

type TEndConditionModalProps = {
  workerId: string;
  condition: TWorkerCondition;
  open: boolean;
  onClose: () => void;
};

export const EndConditionModal = ({ workerId, condition, open, onClose }: TEndConditionModalProps) => (
  <Modal open={open} onClose={onClose} title="Terminar la condición vigente" description="Desde el día siguiente a la fecha de fin ya no se revisan sus avisos.">
    <EndConditionForm workerId={workerId} condition={condition} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
