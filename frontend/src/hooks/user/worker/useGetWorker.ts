import { useQuery } from '@tanstack/react-query';
import { getWorker } from '@/services/user/worker/worker.service';

// El detalle de un trabajador. Lo piden todas las pestañas del detalle: con la misma llave sale de la caché.
export const useGetWorker = ({ workerId }: { workerId: string | undefined }) =>
  useQuery({
    queryKey: ['worker', workerId],
    queryFn: () => getWorker(workerId as string),
    enabled: Boolean(workerId),
  });
