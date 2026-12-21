import { useQuery } from '@tanstack/react-query';
import { getOwnerMe } from '@/services/auth/auth.service';

// Sesión del dueño (null = sin sesión). La caché de React Query es el store de la sesión.
export const useGetOwnerMe = () =>
  useQuery({
    queryKey: ['session', 'owner'],
    queryFn: getOwnerMe,
  });
