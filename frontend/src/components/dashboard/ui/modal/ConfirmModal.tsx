import type { ReactNode } from 'react';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { ActionButton } from '../buttons/ActionButton';
import { Modal } from './Modal';

type TConfirmModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  desc: ReactNode;
  confirmText?: ReactNode;
  cancelBtnText?: string;
  destructive?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  handleConfirm: () => void;
};

// Pregunta antes de una acción: Cancelar o Continuar.
export const ConfirmModal = ({ open, onOpenChange, title, desc, confirmText = 'Continuar', cancelBtnText = 'Cancelar', destructive, disabled, children, handleConfirm }: TConfirmModalProps) => (
  <Modal
    open={open}
    onClose={() => onOpenChange(false)}
    size="sm"
    title={title}
    description={desc}
    footer={
      <>
        <ActionButton variant="outline" width="full" className="small:flex-1" onClick={() => onOpenChange(false)}>
          <HiOutlineXMark aria-hidden />
          {cancelBtnText}
        </ActionButton>
        <ActionButton variant={destructive ? 'danger' : 'primary'} width="full" className="small:flex-1" disabled={disabled} onClick={handleConfirm}>
          {confirmText}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </>
    }
  >
    {children}
  </Modal>
);
