import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { LinkButton } from '../../../ui/buttons/LinkButton';
import { CopyField } from '../../../ui/data-display/CopyField';
import { Modal } from '../../../ui/modal/Modal';
import { CreateInvitationForm } from './CreateInvitationForm';

type TCreateInvitationModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateInvitationModal = ({ open, onClose }: TCreateInvitationModalProps) => {
  const [link, setLink] = useState<string | null>(null);

  const close = () => {
    setLink(null);
    onClose();
  };

  if (link) {
    return (
      <Modal
        open={open}
        onClose={close}
        title="Invitación lista"
        description="Mándale este enlace por WhatsApp o correo. Vence en 72 horas y sirve una sola vez."
        footer={
          <>
            <ActionButton width="responsive" variant="outline" onClick={close}>
              Listo
              <HiOutlineCheck aria-hidden />
            </ActionButton>
            <LinkButton width="responsive" href={`https://wa.me/?text=${encodeURIComponent(`Hola, registra tu empresa en Jormenda aquí: ${link}`)}`}>
              <FaWhatsapp aria-hidden />
              Mandar por WhatsApp
            </LinkButton>
          </>
        }
      >
        <CopyField value={link} label="Enlace de invitación" />
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={close} title="Generar invitación">
      <CreateInvitationForm onSuccess={setLink} onCancel={close} />
    </Modal>
  );
};
