import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { CreateServicePeriodForm } from './CreateServicePeriodForm';

type TCreateServicePeriodModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const CreateServicePeriodModal = ({ company, open, onClose }: TCreateServicePeriodModalProps) => (
  <Modal open={open} onClose={onClose} title="Registrar periodo" description="Las fechas y el monto se calculan solos a partir del plan y los meses.">
    <CreateServicePeriodForm companyId={company.id} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
