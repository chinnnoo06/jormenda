import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { VoidServicePeriodForm } from './VoidServicePeriodForm';

type TVoidServicePeriodModalProps = {
  company: TCompanyForAdmin;
  period: TServicePeriodForAdmin;
  open: boolean;
  onClose: () => void;
};

export const VoidServicePeriodModal = ({ company, period, open, onClose }: TVoidServicePeriodModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Anular el último periodo"
    description={`El periodo del ${formatLocalDate(period.startDate)} al ${formatLocalDate(period.endedEarlyOn ?? period.endDate)} queda marcado como anulado; no se borra.`}
  >
    <VoidServicePeriodForm companyId={company.id} period={period} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
