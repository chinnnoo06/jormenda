import { useOutletContext } from 'react-router';
import { HiOutlinePlus } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { RequestAddWorkdayModal } from './RequestAddWorkdayModal';

type TRequestAddWorkdayButtonProps = {
  companyTimeZone: string;
  /** Primer día que todavía puede pedir (correctionRequestFrom). */
  minDate: string;
};

export const RequestAddWorkdayButton = ({ companyTimeZone, minDate }: TRequestAddWorkdayButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
          <HiOutlinePlus aria-hidden />
          Solicitar jornada completa
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <RequestAddWorkdayModal companyTimeZone={companyTimeZone} minDate={minDate} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
