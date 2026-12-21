import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { ActionButton } from '../ui/buttons/ActionButton';
import { Input } from '../ui/form/Input';
import { Label } from '../ui/form/Label';
import { Modal } from '../ui/modal/Modal';

type TDeactivateWorkerModalProps = {
  worker: TWorker | null;
  onClose: () => void;
};

// Dar de baja: pide la fecha de baja. El historial se conserva.
export const DeactivateWorkerModal = ({ worker, onClose }: TDeactivateWorkerModalProps) => (
  <Modal
    open={Boolean(worker)}
    onClose={onClose}
    title={`Dar de baja a ${worker?.name ?? ''}`}
    description="Ya no podrá marcar, pero todo su historial se conserva. Puedes reactivarlo cuando quieras."
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton
          variant="danger"
          onClick={() => {
            toast.success(`Diste de baja a ${worker?.name}`, { description: 'Su historial se conserva.' });
            onClose();
          }}
        >
          Dar de baja
        </ActionButton>
      </>
    }
  >
    <div className="flex flex-col gap-2">
      <Label htmlFor="deactivate-date">Fecha de baja</Label>
      <Input id="deactivate-date" type="date" defaultValue="2027-01-11" />
    </div>
  </Modal>
);
