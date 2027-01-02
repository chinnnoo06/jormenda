import { useLogout } from '@/hooks/dashboard/useLogout';
import { ConfirmModal } from '../modal/ConfirmModal';

type TSignOutModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  logoutUrl: string;
};

// Confirmación de «Cerrar sesión»: el modal se queda abierto mientras responde el backend.
export const SignOutModal = ({ open, onOpenChange, logoutUrl }: TSignOutModalProps) => {
  const { mutate, isPending } = useLogout(logoutUrl);

  return (
    <ConfirmModal
      open={open}
      onOpenChange={onOpenChange}
      title="Cerrar sesión"
      desc="¿Seguro que quieres cerrar sesión? Para volver a entrar necesitarás tu correo o usuario y tu contraseña."
      confirmText={isPending ? 'Cerrando sesión…' : 'Cerrar sesión'}
      disabled={isPending}
      handleConfirm={() => mutate()}
    />
  );
};
