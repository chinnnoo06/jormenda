import { useQuery } from '@tanstack/react-query';
import { viewDemo } from '@/services/demo-request.service';

// Una sola petición por visita (cada una suma una vista); no va al 500: la página muestra su propio error.
export const useGetDemoVideo = ({ token }: { token: string }) =>
  useQuery({
    queryKey: ['demo-requests', 'view', token],
    queryFn: () => viewDemo(token),
    enabled: token !== '',
    staleTime: Infinity,
    throwOnError: false,
  });
