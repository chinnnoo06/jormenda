import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { CreateConditionModal } from './CreateConditionModal';

export const CreateConditionButton = ({ workerId }: { workerId: string }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Registrar periodo
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <CreateConditionModal workerId={workerId} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
