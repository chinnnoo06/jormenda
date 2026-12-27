import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { formatRecordTime } from '@/utils/formatDate';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { VoidWorkdayForm } from './VoidWorkdayForm';

type TVoidWorkdayModalProps = {
  workerId: string;
  record: TTimeRecord;
  companyTimeZone: string;
  open: boolean;
  onClose: () => void;
};

export const VoidWorkdayModal = ({ workerId, record, companyTimeZone, open, onClose }: TVoidWorkdayModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Anular la jornada"
    description={`Se anula completa la jornada que entró a las ${formatRecordTime(record.time, record.timeZone, companyTimeZone)}: entrada, descansos y salida. Sus marcas se siguen viendo, pero ya no cuentan. No se puede deshacer.`}
  >
    <VoidWorkdayForm workerId={workerId} record={record} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
