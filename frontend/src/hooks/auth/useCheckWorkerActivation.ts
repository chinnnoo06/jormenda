import { useQuery } from '@tanstack/react-query';
import { checkWorkerActivation } from '@/services/auth/auth.service';

// Igual que la invitación: no se vuelve a revisar mientras se llena el formulario; al activar, el backend lo revisa otra vez.
export const useCheckWorkerActivation = ({ token }: { token: string }) =>
  useQuery({
    queryKey: ['worker-activation', 'check', token],
    queryFn: () => checkWorkerActivation(token),
    enabled: token !== '',
    staleTime: Infinity,
  });
