import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { ApproveCompanyModal } from './ApproveCompanyModal';

export const ApproveCompanyButton = ({ company }: { company: TCompanyForAdmin }) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton onClick={openModal}>
        Aprobar
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <ApproveCompanyModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
