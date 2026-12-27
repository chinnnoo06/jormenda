import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { AddWorkdayForm } from './AddWorkdayForm';

type TAddWorkdayModalProps = {
  workerId: string;
  companyTimeZone: string;
  open: boolean;
  onClose: () => void;
};

export const AddWorkdayModal = ({ workerId, companyTimeZone, open, onClose }: TAddWorkdayModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Agregar una jornada completa"
    description="Para un día que no se marcó: entrada y salida juntas. Los descansos se agregan después como marcas sueltas."
  >
    <AddWorkdayForm workerId={workerId} companyTimeZone={companyTimeZone} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
