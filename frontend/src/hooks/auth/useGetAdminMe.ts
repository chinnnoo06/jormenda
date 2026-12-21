import { useQuery } from '@tanstack/react-query';
import { getAdminMe } from '@/services/auth/auth.service';

// Sesión del administrador (null = sin sesión).
export const useGetAdminMe = () =>
  useQuery({
    queryKey: ['session', 'admin'],
    queryFn: getAdminMe,
  });
