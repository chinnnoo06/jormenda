import { useQuery } from '@tanstack/react-query';
import { getAdminProfile } from '@/services/user/admin/admin.service';

// El perfil del admin (Ajustes → Perfil). Pedir el cambio de correo lo invalida para mostrar el correo pendiente.
export const useGetAdminProfile = () =>
  useQuery({
    queryKey: ['admin'],
    queryFn: getAdminProfile,
  });
