import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { RequestAddRecordModal } from './RequestAddRecordModal';

type TRequestAddRecordButtonProps = {
  localDate: string;
  /** La zona de las marcas del día: la nueva se captura en esa misma. */
  timeZone: string;
};

export const RequestAddRecordButton = ({ localDate, timeZone }: TRequestAddRecordButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Solicitar marca que falta
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <RequestAddRecordModal localDate={localDate} timeZone={timeZone} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
