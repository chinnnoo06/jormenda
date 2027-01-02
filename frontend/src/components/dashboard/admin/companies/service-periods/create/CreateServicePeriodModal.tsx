import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { CreateServicePeriodForm } from './CreateServicePeriodForm';

type TCreateServicePeriodModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const CreateServicePeriodModal = ({ company, open, onClose }: TCreateServicePeriodModalProps) => (
  <Modal open={open} onClose={onClose} title="Registrar pago" description="Elige los lugares, el ciclo y los meses que pagó. Las fechas y el monto se calculan solos.">
    <CreateServicePeriodForm company={company} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
