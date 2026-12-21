import { HiOutlineArrowPath } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { ReactivateCompanyModal } from './ReactivateCompanyModal';

type TReactivateCompanyButtonProps = {
  company: TCompanyForAdmin;
};

export const ReactivateCompanyButton = ({ company }: TReactivateCompanyButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton onClick={openModal}>
        <HiOutlineArrowPath aria-hidden />
        Reactivar
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <ReactivateCompanyModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
