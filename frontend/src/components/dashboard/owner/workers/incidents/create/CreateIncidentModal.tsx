import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { CreateIncidentForm } from './CreateIncidentForm';

type TCreateIncidentModalProps = {
  worker: TWorkerForOwner;
  open: boolean;
  onClose: () => void;
};

export const CreateIncidentModal = ({ worker, open, onClose }: TCreateIncidentModalProps) => (
  <Modal open={open} onClose={onClose} title="Registrar una incidencia" description="El trabajador recibe un aviso. No se edita después: si está mal, se anula y se registra de nuevo.">
    <CreateIncidentForm worker={worker} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
