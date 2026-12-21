import { useState } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { ActionButton } from '../../../ui/buttons/ActionButton';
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
          <ActionButton onClick={close}>
            Listo
            <HiOutlineCheck aria-hidden />
          </ActionButton>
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
