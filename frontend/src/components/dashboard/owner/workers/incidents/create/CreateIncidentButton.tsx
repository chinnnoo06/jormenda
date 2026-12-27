import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { CreateIncidentModal } from './CreateIncidentModal';

export const CreateIncidentButton = ({ worker }: { worker: TWorkerForOwner }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Registrar incidencia
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <CreateIncidentModal worker={worker} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
