import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { ChangeTimeForm } from './ChangeTimeForm';

type TChangeTimeModalProps = {
  workerId: string;
  record: TTimeRecord;
  confirmDate?: string;
  open: boolean;
  onClose: () => void;
};

export const ChangeTimeModal = ({ workerId, record, confirmDate, open, onClose }: TChangeTimeModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title={confirmDate ? 'Confirmar la salida' : `Corregir la hora: ${TIME_RECORD_TYPE_LABEL[record.type].toLowerCase()}`}
    description={
      confirmDate
        ? 'Fue un cierre automático. Confirma la hora o corrígela: las horas extra de esa jornada se calculan al confirmarla.'
        : 'Se aplica de inmediato. El trabajador recibe un aviso con el cambio y puede aceptarlo o impugnarlo.'
    }
  >
    <ChangeTimeForm workerId={workerId} record={record} confirmDate={confirmDate} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
