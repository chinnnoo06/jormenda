import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineArrowPath, HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWorker } from '@/hooks/user/worker/useWorker';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { CopyField } from '@/components/dashboard/ui/data-display/CopyField';
import { Modal } from '@/components/dashboard/ui/modal/Modal';

type TResetAccessModalProps = {
  worker: TWorkerForOwner;
  open: boolean;
  onClose: () => void;
};

// Dos pasos, como el alta: confirmar y después el enlace nuevo (se muestra una sola vez: al cerrar se olvida).
export const ResetAccessModal = ({ worker, open, onClose }: TResetAccessModalProps) => {
  const { resetAccess } = useWorker({ workerId: worker.publicId });
  // Al cerrar, el enlace ya mostrado se descarta: al volver a abrir sale el paso de confirmar.
  const [dismissedLink, setDismissedLink] = useState<string | null>(null);
  const link = resetAccess.link !== dismissedLink ? resetAccess.link : null;

  const close = () => {
    setDismissedLink(resetAccess.link);
    onClose();
  };

  useEffect(() => {
    if (resetAccess.error) toast.error(resetAccess.error, { id: 'reset-worker-access', toasterId: MODAL_TOASTER_ID });
  }, [resetAccess.error]);

  useEffect(() => {
    if (resetAccess.success) toast.success(resetAccess.success, { id: 'reset-worker-access', toasterId: MODAL_TOASTER_ID });
  }, [resetAccess.success]);

  if (link) {
    return (
      <Modal
        open={open}
        onClose={close}
        title="Enlace nuevo de acceso"
        description={`Mándale este enlace a ${worker.fullName} por WhatsApp. Con él define su contraseña nueva. Sirve una sola vez y vence en 72 horas.`}
        footer={
          <>
            <ActionButton width="responsive" variant="outline" onClick={close}>
              Listo
              <HiOutlineCheck aria-hidden />
            </ActionButton>
            <LinkButton width="responsive" href={`https://wa.me/?text=${encodeURIComponent(`Hola, entra a Jormenda con este enlace y define tu contraseña: ${link}`)}`}>
              <FaWhatsapp aria-hidden />
              Mandar por WhatsApp
            </LinkButton>
          </>
        }
      >
        <CopyField value={link} label="Enlace de activación" />
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={`Restablecer el acceso de ${worker.fullName}`}
      description="Su contraseña deja de servir, se cierran sus sesiones y el enlace anterior se anula. Te damos uno nuevo para que defina otra."
      footer={
        <>
          <ActionButton width="responsive" variant="outline" onClick={close}>
            <HiOutlineXMark aria-hidden />
            Cancelar
          </ActionButton>
          <ActionButton width="responsive" loading={resetAccess.loading} onClick={() => resetAccess.handleResetAccess()}>
            <HiOutlineArrowPath aria-hidden />
            {resetAccess.loading ? 'Generando…' : 'Generar enlace'}
          </ActionButton>
        </>
      }
    />
  );
};
