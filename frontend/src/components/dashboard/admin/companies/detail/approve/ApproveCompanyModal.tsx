import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { ApproveCompanyForm } from './ApproveCompanyForm';

type TApproveCompanyModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const ApproveCompanyModal = ({ company, open, onClose }: TApproveCompanyModalProps) => (
  <Modal open={open} onClose={onClose} title="Aprobar la empresa" description="Elige el plan y los meses del primer periodo. Las fechas y el monto se calculan solos.">
    <ApproveCompanyForm companyId={company.id} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
