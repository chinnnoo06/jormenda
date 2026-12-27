import { useOutletContext } from 'react-router';
import { HiOutlineXMark } from 'react-icons/hi2';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { RespondCorrectionModal } from './RespondCorrectionModal';

export const DisputeCorrectionButton = ({ correction }: { correction: TCorrection }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="danger" disabled={readOnly} onClick={openModal}>
          <HiOutlineXMark aria-hidden />
          Impugnar
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <RespondCorrectionModal correction={correction} response="dispute" open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
