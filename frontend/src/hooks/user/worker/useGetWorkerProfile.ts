import { useQuery } from '@tanstack/react-query';
import { getWorkerProfile } from '@/services/user/worker/worker.service';

// El perfil del trabajador (Ajustes › Perfil), solo lectura.
export const useGetWorkerProfile = () =>
  useQuery({
    queryKey: ['worker', 'profile'],
    queryFn: getWorkerProfile,
  });
