import { useCallback, useState } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { EditWorkerForm } from './EditWorkerForm';

type TEditWorkerModalProps = {
  worker: TWorkerForOwner;
  open: boolean;
  onClose: () => void;
};

// Si el horario nuevo genera horas extra, un segundo paso con los avisos; si no, se cierra al guardar.
export const EditWorkerModal = ({ worker, open, onClose }: TEditWorkerModalProps) => {
  const [warnings, setWarnings] = useState<string[]>([]);

  const close = useCallback(() => {
    setWarnings([]);
    onClose();
  }, [onClose]);

  // Estable: el formulario la llama desde un efecto
  const handleSuccess = useCallback(
    (result: string[]) => {
      if (result.length === 0) return close();
      setWarnings(result);
    },
    [close],
  );

  if (warnings.length > 0) {
    return (
      <Modal
        open={open}
        onClose={close}
        title="Cambios guardados"
        description="Revisa este aviso sobre su horario. Es informativo: no impide nada."
        footer={
          <ActionButton width="responsive" onClick={close}>
            Listo
            <HiOutlineCheck aria-hidden />
          </ActionButton>
        }
      >
        <div className="flex flex-col gap-4">
          {warnings.map((warning) => (
            <Notice key={warning} title="Aviso sobre su horario">{warning}</Notice>
          ))}
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={close} title="Editar trabajador" description="Los cambios aplican desde hoy; lo ya calculado no se recalcula." size="lg">
      <EditWorkerForm worker={worker} onSuccess={handleSuccess} onCancel={close} />
    </Modal>
  );
};
