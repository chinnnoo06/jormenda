import { useQuery } from '@tanstack/react-query';
import { getWorkerMe } from '@/services/auth/auth.service';

// Sesión del trabajador (null = sin sesión).
export const useGetWorkerMe = () =>
  useQuery({
    queryKey: ['session', 'worker'],
    queryFn: getWorkerMe,
  });
