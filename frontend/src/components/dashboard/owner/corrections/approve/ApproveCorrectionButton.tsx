import { useOutletContext } from 'react-router';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { ApproveCorrectionModal } from './ApproveCorrectionModal';

export const ApproveCorrectionButton = ({ correction }: { correction: TCorrection }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton disabled={readOnly} onClick={openModal}>
          Aprobar
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <ApproveCorrectionModal correction={correction} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
