import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { DeactivateWorkerForm } from './DeactivateWorkerForm';

type TDeactivateWorkerModalProps = {
  worker: TWorkerForOwner;
  open: boolean;
  onClose: () => void;
};

export const DeactivateWorkerModal = ({ worker, open, onClose }: TDeactivateWorkerModalProps) => (
  <Modal open={open} onClose={onClose} title={`Dar de baja a ${worker.fullName}`} description="Ya no podrá entrar ni marcar, pero todo su historial se conserva. Puedes reactivarlo cuando quieras.">
    <DeactivateWorkerForm worker={worker} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
