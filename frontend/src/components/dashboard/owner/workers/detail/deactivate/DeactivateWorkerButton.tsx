import { HiOutlineUserMinus } from 'react-icons/hi2';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { DeactivateWorkerModal } from './DeactivateWorkerModal';

// Sin readOnly: con el servicio vencido se puede dar de baja para renovar con menos lugares.
export const DeactivateWorkerButton = ({ worker }: { worker: TWorkerForOwner }) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="danger" onClick={openModal}>
        <HiOutlineUserMinus aria-hidden />
        Dar de baja
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <DeactivateWorkerModal worker={worker} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
