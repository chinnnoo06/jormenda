import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../ui/modal/ModalTrigger';
import type { TButtonVariant } from '../../../ui/buttons/types';
import { SubmitCompanyModal } from './SubmitCompanyModal';

type TSubmitCompanyButtonProps = {
  rejected?: boolean;
  variant?: TButtonVariant;
};

export const SubmitCompanyButton = ({ rejected = false, variant = 'primary' }: TSubmitCompanyButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant={variant} onClick={openModal}>
        {rejected ? 'Corregir mis datos' : 'Activar mi cuenta'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <SubmitCompanyModal open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
