import { useOutletContext } from 'react-router';
import { HiOutlineArrowPath } from 'react-icons/hi2';
import { usePlanLimit } from '@/hooks/company/usePlanLimit';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { ReactivateWorkerModal } from './ReactivateWorkerModal';

export const ReactivateWorkerButton = ({ worker }: { worker: TWorkerForOwner }) => {
  const readOnly = useOutletContext<boolean>();
  const { isFull } = usePlanLimit();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton disabled={readOnly || isFull} onClick={openModal}>
          <HiOutlineArrowPath aria-hidden />
          Reactivar
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <ReactivateWorkerModal worker={worker} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
