import { useEffect } from 'react';
import { toast } from 'sonner';
import { useWorker } from '@/hooks/user/worker/useWorker';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ConfirmModal } from '@/components/dashboard/ui/modal/ConfirmModal';

type TReactivateWorkerModalProps = {
  worker: TWorkerForOwner;
  open: boolean;
  onClose: () => void;
};

export const ReactivateWorkerModal = ({ worker, open, onClose }: TReactivateWorkerModalProps) => {
  const { reactivateWorker } = useWorker({ workerId: worker.publicId });

  useEffect(() => {
    if (reactivateWorker.error) {
      toast.error(reactivateWorker.error, { id: 'reactivate-worker' });
      onClose();
    }
    if (reactivateWorker.success) {
      toast.success(reactivateWorker.success, { id: 'reactivate-worker' });
      onClose();
    }
  }, [reactivateWorker.error, reactivateWorker.success, onClose]);

  return (
    <ConfirmModal
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title={`¿Reactivar a ${worker.fullName}?`}
      desc="Vuelve a contar en tu plan y puede marcar de nuevo. Si todavía no tiene contraseña, genérale su enlace con «Restablecer acceso»."
      confirmText={reactivateWorker.loading ? 'Reactivando…' : 'Reactivar'}
      disabled={reactivateWorker.loading}
      handleConfirm={() => reactivateWorker.handleReactivateWorker()}
    />
  );
};
