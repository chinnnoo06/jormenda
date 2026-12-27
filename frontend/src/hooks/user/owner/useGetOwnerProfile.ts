import { useQuery } from '@tanstack/react-query';
import { getOwnerProfile } from '@/services/user/owner/owner.service';

// El perfil del dueño (Ajustes → Perfil). Editarlo invalida ['owner'] y la sesión, ['session', 'owner'].
export const useGetOwnerProfile = () =>
  useQuery({
    queryKey: ['owner'],
    queryFn: getOwnerProfile,
  });
