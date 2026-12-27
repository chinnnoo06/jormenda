import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { RequestChangeTimeModal } from './RequestChangeTimeModal';

export const RequestChangeTimeButton = ({ record }: { record: TTimeRecord }) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePencilSquare aria-hidden />
          Solicitar cambio
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <RequestChangeTimeModal record={record} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
