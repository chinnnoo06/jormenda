import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../../ui/modal/ModalTrigger';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { UpdateServicePeriodNoteModal } from './UpdateServicePeriodNoteModal';

type TUpdateServicePeriodNoteButtonProps = {
  companyId: number;
  period: TServicePeriodForAdmin;
};

export const UpdateServicePeriodNoteButton = ({ companyId, period }: TUpdateServicePeriodNoteButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="outline" onClick={openModal}>
        <HiOutlinePencilSquare aria-hidden />
        Editar nota
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <UpdateServicePeriodNoteModal companyId={companyId} period={period} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
