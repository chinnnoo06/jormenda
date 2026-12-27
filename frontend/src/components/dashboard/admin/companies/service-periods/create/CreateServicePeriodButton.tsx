import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { CreateServicePeriodModal } from './CreateServicePeriodModal';

export const CreateServicePeriodButton = ({ company }: { company: TCompanyForAdmin }) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton onClick={openModal}>
        Registrar periodo
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <CreateServicePeriodModal company={company} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
