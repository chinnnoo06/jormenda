import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { SuspendCompanyForm } from './SuspendCompanyForm';

type TSuspendCompanyModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const SuspendCompanyModal = ({ company, open, onClose }: TSuspendCompanyModalProps) => (
  <Modal open={open} onClose={onClose} title="Suspender la empresa" description="Nadie de la empresa podrá usar Jormenda. Los registros se conservan.">
    <SuspendCompanyForm companyId={company.id} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
