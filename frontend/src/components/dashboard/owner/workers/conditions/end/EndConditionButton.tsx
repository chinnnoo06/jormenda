import { useOutletContext } from 'react-router';
import { HiOutlineStopCircle } from 'react-icons/hi2';
import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { EndConditionModal } from './EndConditionModal';

type TEndConditionButtonProps = {
  workerId: string;
  condition: TWorkerCondition;
};

export const EndConditionButton = ({ workerId, condition }: TEndConditionButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlineStopCircle aria-hidden />
          Terminar la vigente
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <EndConditionModal workerId={workerId} condition={condition} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
