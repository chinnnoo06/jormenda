import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { RejectCompanyForm } from './RejectCompanyForm';

type TRejectCompanyModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const RejectCompanyModal = ({ company, open, onClose }: TRejectCompanyModalProps) => (
  <Modal open={open} onClose={onClose} title="Rechazar la empresa" description="El dueño ve el motivo y puede corregir y reenviar.">
    <RejectCompanyForm companyId={company.id} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
