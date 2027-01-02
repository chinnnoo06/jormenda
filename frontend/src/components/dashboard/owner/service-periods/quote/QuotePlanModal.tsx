import { Modal } from '../../../ui/modal/Modal';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { QuotePlanForm } from './QuotePlanForm';

type TQuotePlanModalProps = {
  companyPlan: TCompanyPlan;
  tradeName: string;
  timeZone: string;
  open: boolean;
  onClose: () => void;
};

export const QuotePlanModal = ({ companyPlan, tradeName, timeZone, open, onClose }: TQuotePlanModalProps) => (
  <Modal open={open} onClose={onClose} title="Cotizar" description="Elige tus lugares, el ciclo y los meses. Las fechas y el total se calculan solos.">
    <QuotePlanForm companyPlan={companyPlan} tradeName={tradeName} timeZone={timeZone} onCancel={onClose} />
  </Modal>
);
