import { useQuery } from '@tanstack/react-query';
import { getWorkersTodayWarnings } from '@/services/workday/time-record.service';

const POLL_INTERVAL = 60 * 1000;

// Todos los avisos de hoy (los críticos primero), sin paginar. Cada minuto y al volver a la pestaña, igual que la tabla.
export const useGetWorkersTodayWarnings = () =>
  useQuery({
    queryKey: ['workers', 'today', 'warnings'],
    queryFn: getWorkersTodayWarnings,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });
