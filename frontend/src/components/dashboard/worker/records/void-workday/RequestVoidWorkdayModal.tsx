import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { formatRecordTime } from '@/utils/formatDate';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { RequestVoidWorkdayForm } from './RequestVoidWorkdayForm';

type TRequestVoidWorkdayModalProps = {
  record: TTimeRecord;
  companyTimeZone: string;
  open: boolean;
  onClose: () => void;
};

export const RequestVoidWorkdayModal = ({ record, companyTimeZone, open, onClose }: TRequestVoidWorkdayModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Solicitar anular la jornada"
    description={`Para una jornada que no trabajaste: la que entró a las ${formatRecordTime(record.time, record.timeZone, companyTimeZone)}, completa (entrada, descansos y salida). Si tu patrón la aprueba, sus marcas se siguen viendo pero ya no cuentan. No se puede deshacer.`}
  >
    <RequestVoidWorkdayForm record={record} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
