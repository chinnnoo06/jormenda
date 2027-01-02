import { HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { useLogout } from '@/hooks/dashboard/useLogout';
import { ActionButton } from '../ui/buttons/ActionButton';

// Pantallas de estado de la empresa del trabajador: sin panel ni menú, la única salida es cerrar sesión.
export const WorkerSignOutButton = () => {
  const { mutate, isPending } = useLogout('/iniciar-sesion?rol=trabajador');

  return (
    <ActionButton variant="outline" width="responsive" loading={isPending} onClick={() => mutate()}>
      <HiOutlineArrowRightOnRectangle aria-hidden />
      {isPending ? 'Cerrando sesión…' : 'Cerrar sesión'}
    </ActionButton>
  );
};
