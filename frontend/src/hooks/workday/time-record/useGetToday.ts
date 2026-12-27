import { useQuery } from '@tanstack/react-query';
import { getToday } from '@/services/workday/time-record.service';

const POLL_INTERVAL = 60 * 1000;

// Con la jornada abierta las horas y los avisos cambian solos: se pide cada minuto y al volver a la pestaña.
export const useGetToday = () =>
  useQuery({
    queryKey: ['my-workday', 'today'],
    queryFn: getToday,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });
