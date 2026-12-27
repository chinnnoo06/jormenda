import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { EditWorkerModal } from './EditWorkerModal';

export const EditWorkerButton = ({ worker }: { worker: TWorkerForOwner }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePencilSquare aria-hidden />
          Editar
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <EditWorkerModal worker={worker} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
