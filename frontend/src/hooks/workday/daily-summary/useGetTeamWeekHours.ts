import { useQuery } from '@tanstack/react-query';
import { getTeamWeekHours } from '@/services/workday/daily-summary.service';

const POLL_INTERVAL = 60 * 1000;

// Gráfica del inicio: un día entra al cerrarse cada jornada, así que se pide cada minuto y al volver a la pestaña,
// como el panel «ahora».
export const useGetTeamWeekHours = () =>
  useQuery({
    queryKey: ['workers', 'week-hours'],
    queryFn: getTeamWeekHours,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });
