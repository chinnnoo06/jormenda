import { HiOutlineXMark } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { RejectCompanyModal } from './RejectCompanyModal';

type TRejectCompanyButtonProps = {
  company: TCompanyForAdmin;
};

export const RejectCompanyButton = ({ company }: TRejectCompanyButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="danger" onClick={openModal}>
        <HiOutlineXMark aria-hidden />
        Rechazar
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <RejectCompanyModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
