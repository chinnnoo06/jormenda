import { HiOutlineNoSymbol } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { SuspendCompanyModal } from './SuspendCompanyModal';

type TSuspendCompanyButtonProps = {
  company: TCompanyForAdmin;
};

export const SuspendCompanyButton = ({ company }: TSuspendCompanyButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="danger" onClick={openModal}>
        <HiOutlineNoSymbol aria-hidden />
        Suspender
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <SuspendCompanyModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
