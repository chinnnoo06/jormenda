import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { AddWorkdayModal } from './AddWorkdayModal';

type TAddWorkdayButtonProps = {
  workerId: string;
  companyTimeZone: string;
};

export const AddWorkdayButton = ({ workerId, companyTimeZone }: TAddWorkdayButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Agregar jornada completa
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <AddWorkdayModal workerId={workerId} companyTimeZone={companyTimeZone} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
