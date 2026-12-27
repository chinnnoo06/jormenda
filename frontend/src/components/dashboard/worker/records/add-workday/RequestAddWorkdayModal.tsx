import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { RequestAddWorkdayForm } from './RequestAddWorkdayForm';

type TRequestAddWorkdayModalProps = {
  companyTimeZone: string;
  minDate: string;
  open: boolean;
  onClose: () => void;
};

export const RequestAddWorkdayModal = ({ companyTimeZone, minDate, open, onClose }: TRequestAddWorkdayModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Solicitar una jornada completa"
    description="Para un día que no marcaste: entrada y salida juntas. Los descansos se piden después como marcas que faltan."
  >
    <RequestAddWorkdayForm companyTimeZone={companyTimeZone} minDate={minDate} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
