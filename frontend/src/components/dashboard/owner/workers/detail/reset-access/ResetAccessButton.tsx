import { useOutletContext } from 'react-router';
import { HiOutlineKey } from 'react-icons/hi2';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { ResetAccessModal } from './ResetAccessModal';

export const ResetAccessButton = ({ worker }: { worker: TWorkerForOwner }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlineKey aria-hidden />
          Restablecer acceso
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <ResetAccessModal worker={worker} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
