import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { AddRecordModal } from './AddRecordModal';

type TAddRecordButtonProps = {
  workerId: string;
  localDate: string;
  /** La zona de las marcas del día: la nueva se captura en esa misma. */
  timeZone: string;
};

export const AddRecordButton = ({ workerId, localDate, timeZone }: TAddRecordButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Agregar marca que falta
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <AddRecordModal workerId={workerId} localDate={localDate} timeZone={timeZone} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
