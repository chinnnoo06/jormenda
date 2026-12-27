import { formatLocalDate } from '@/utils/formatDate';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { RequestAddRecordForm } from './RequestAddRecordForm';

type TRequestAddRecordModalProps = {
  localDate: string;
  timeZone: string;
  open: boolean;
  onClose: () => void;
};

export const RequestAddRecordModal = ({ localDate, timeZone, open, onClose }: TRequestAddRecordModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Solicitar una marca que falta"
    description={`Jornada del ${formatLocalDate(localDate)}. Tu patrón revisa la solicitud y, si la aprueba, se agrega la marca.`}
  >
    <RequestAddRecordForm localDate={localDate} timeZone={timeZone} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
