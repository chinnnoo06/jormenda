import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { UpdateConditionForm } from './UpdateConditionForm';

type TUpdateConditionModalProps = {
  workerId: string;
  condition: TWorkerCondition;
  open: boolean;
  onClose: () => void;
};

export const UpdateConditionModal = ({ workerId, condition, open, onClose }: TUpdateConditionModalProps) => (
  <Modal open={open} onClose={onClose} title="Corregir la condición vigente" description="Para un error de captura. Los periodos terminados ya no se cambian.">
    <UpdateConditionForm workerId={workerId} condition={condition} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
