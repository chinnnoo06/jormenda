import type { ReactNode } from 'react';
import { useModal } from '@/hooks/dashboard/useModal';

type TModalTriggerProps = {
  /** El botón que abre el modal. */
  renderTrigger: (openModal: () => void, isOpen: boolean) => ReactNode;
  /** El modal (Modal o ConfirmModal) con open={isOpen} y onClose={closeModal}. */
  children: (closeModal: () => void, isOpen: boolean) => ReactNode;
};

// Modal que se abre con un botón, sin crear un estado en la página.
// Un modal que se abre sin botón (por un evento o una fila) usa useModal y pasa open al Modal directamente.
export const ModalTrigger = ({ renderTrigger, children }: TModalTriggerProps) => {
  const { open, actions } = useModal();

  return (
    <>
      {renderTrigger(actions.openModal, open)}
      {children(actions.closeModal, open)}
    </>
  );
};
