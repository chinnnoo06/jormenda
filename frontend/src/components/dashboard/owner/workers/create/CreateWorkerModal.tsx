import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TCreatedWorker } from '@/types/dashboard/worker';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { CopyField } from '@/components/dashboard/ui/data-display/CopyField';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { CreateWorkerForm } from './CreateWorkerForm';

type TCreateWorkerModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateWorkerModal = ({ open, onClose }: TCreateWorkerModalProps) => {
  const [created, setCreated] = useState<TCreatedWorker | null>(null);

  const close = () => {
    setCreated(null);
    onClose();
  };

  if (created) {
    return (
      <Modal
        open={open}
        onClose={close}
        title="Listo, ya está dado de alta"
        description={`Mándale este enlace a ${created.workerName} por WhatsApp. Con él define su contraseña y acepta el aviso de privacidad. Sirve una sola vez y vence en 72 horas.`}
        footer={
          <>
            <ActionButton width="responsive" variant="outline" onClick={close}>
              Listo
              <HiOutlineCheck aria-hidden />
            </ActionButton>
            <LinkButton width="responsive" href={`https://wa.me/?text=${encodeURIComponent(`Hola, activa tu cuenta de Jormenda aquí: ${created.link}`)}`}>
              <FaWhatsapp aria-hidden />
              Mandar por WhatsApp
            </LinkButton>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <CopyField value={created.link} label="Enlace de activación" />
          {created.warnings.map((warning) => (
            <Notice key={warning} title="Aviso sobre su horario">{warning}</Notice>
          ))}
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={close} title="Dar de alta a un trabajador" description="Al terminar te damos su enlace de activación para mandárselo por WhatsApp." size="lg">
      <CreateWorkerForm onSuccess={setCreated} onCancel={close} />
    </Modal>
  );
};
