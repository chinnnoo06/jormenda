import { formatLocalDate } from '@/utils/formatDate';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { AddRecordForm } from './AddRecordForm';

type TAddRecordModalProps = {
  workerId: string;
  localDate: string;
  timeZone: string;
  open: boolean;
  onClose: () => void;
};

export const AddRecordModal = ({ workerId, localDate, timeZone, open, onClose }: TAddRecordModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Agregar una marca que falta"
    description={`Jornada del ${formatLocalDate(localDate)}. Se aplica de inmediato y el trabajador puede aceptarla o impugnarla.`}
  >
    <AddRecordForm workerId={workerId} localDate={localDate} timeZone={timeZone} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
