import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { RequestChangeTimeForm } from './RequestChangeTimeForm';

type TRequestChangeTimeModalProps = {
  record: TTimeRecord;
  open: boolean;
  onClose: () => void;
};

export const RequestChangeTimeModal = ({ record, open, onClose }: TRequestChangeTimeModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title={`Solicitar cambio de hora: ${TIME_RECORD_TYPE_LABEL[record.type].toLowerCase()}`}
    description="Tu patrón revisa la solicitud. Si la aprueba, la hora se corrige y te avisamos."
  >
    <RequestChangeTimeForm record={record} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
