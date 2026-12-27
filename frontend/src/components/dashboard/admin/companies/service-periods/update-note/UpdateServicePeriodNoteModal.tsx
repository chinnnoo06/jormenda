import { Modal } from '../../../../ui/modal/Modal';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { UpdateServicePeriodNoteForm } from './UpdateServicePeriodNoteForm';

type TUpdateServicePeriodNoteModalProps = {
  companyId: number;
  period: TServicePeriodForAdmin;
  open: boolean;
  onClose: () => void;
};

export const UpdateServicePeriodNoteModal = ({ companyId, period, open, onClose }: TUpdateServicePeriodNoteModalProps) => (
  <Modal open={open} onClose={onClose} title="Editar la nota del periodo" description="Solo la ven los administradores.">
    <UpdateServicePeriodNoteForm companyId={companyId} period={period} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
