import { toast } from 'sonner';
import { ActionButton } from '../ui/buttons/ActionButton';
import { Label } from '../ui/form/Label';
import { Textarea } from '../ui/form/Textarea';
import { Modal } from '../ui/modal/Modal';
import { Notice } from '../ui/feedback/Notice';

type TDisputeCorrectionModalProps = {
  open: boolean;
  onClose: () => void;
};

// El trabajador impugna una corrección del patrón.
export const DisputeCorrectionModal = ({ open, onClose }: TDisputeCorrectionModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Impugnar la corrección"
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton variant="danger" onClick={() => { toast.success("Enviamos tu impugnación", { description: "Tu empresa la verá en su bandeja." }); onClose(); }}>Impugnar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      <Notice title="La marca quedará en desacuerdo para siempre">Tu patrón y tú verán que no estás de acuerdo con este cambio.</Notice>
      <div className="flex flex-col gap-2">
        <Label htmlFor="dispute-comment" optional>Comentario</Label>
        <Textarea id="dispute-comment" placeholder="Cuéntale a tu patrón por qué no estás de acuerdo" />
      </div>
    </div>
  </Modal>
);
