import { HiOutlineNoSymbol } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { VoidServicePeriodModal } from './VoidServicePeriodModal';

type TVoidServicePeriodButtonProps = {
  company: TCompanyForAdmin;
  period: TServicePeriodForAdmin;
};

export const VoidServicePeriodButton = ({ company, period }: TVoidServicePeriodButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="danger" onClick={openModal}>
        <HiOutlineNoSymbol aria-hidden />
        Anular el último
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <VoidServicePeriodModal company={company} period={period} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
