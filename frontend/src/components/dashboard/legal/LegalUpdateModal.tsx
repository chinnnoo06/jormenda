import type { ReactNode } from 'react';
import { Modal } from '../ui/modal/Modal';

type TLegalUpdateModalProps = {
  open: boolean;
  title: string;
  children: ReactNode;
};

// Obligatorio cuando hay una versión nueva del aviso de privacidad o de los términos: sin cerrar, hasta aceptar o salir.
export const LegalUpdateModal = ({ open, title, children }: TLegalUpdateModalProps) => (
  <Modal open={open} required title={title} description="Para seguir usando Jormenda, revisa los cambios y acéptalos. Tus registros no cambian.">
    {children}
  </Modal>
);
