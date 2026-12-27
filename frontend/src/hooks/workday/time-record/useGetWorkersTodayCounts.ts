import { useQuery } from '@tanstack/react-query';
import { getWorkersTodayCounts } from '@/services/workday/time-record.service';

const POLL_INTERVAL = 60 * 1000;

// Las cifras del panel «ahora» (trabajando, en descanso, fuera de turno), de todos los activos.
export const useGetWorkersTodayCounts = () =>
  useQuery({
    queryKey: ['workers', 'today', 'counts'],
    queryFn: getWorkersTodayCounts,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });
