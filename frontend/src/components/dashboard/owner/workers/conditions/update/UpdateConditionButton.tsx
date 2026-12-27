import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { UpdateConditionModal } from './UpdateConditionModal';

type TUpdateConditionButtonProps = {
  workerId: string;
  condition: TWorkerCondition;
};

export const UpdateConditionButton = ({ workerId, condition }: TUpdateConditionButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePencilSquare aria-hidden />
          Corregir la vigente
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <UpdateConditionModal workerId={workerId} condition={condition} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
