import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { UpdateCompanyLegalNameModal } from './UpdateCompanyLegalNameModal';

type TUpdateCompanyLegalNameButtonProps = {
  company: TCompanyForAdmin;
};

export const UpdateCompanyLegalNameButton = ({ company }: TUpdateCompanyLegalNameButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="outline" onClick={openModal}>
        <HiOutlinePencilSquare aria-hidden />
        Cambiar razón social
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <UpdateCompanyLegalNameModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
