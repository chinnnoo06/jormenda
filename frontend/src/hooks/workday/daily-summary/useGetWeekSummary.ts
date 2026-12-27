import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWeekSummary } from '@/services/workday/daily-summary.service';

// La semana del trabajador (?semana=). Al marcar se invalida ['my-workday'], que la incluye.
export const useGetWeekSummary = ({ weekStart }: { weekStart?: string }) =>
  useQuery({
    queryKey: ['my-workday', 'summary', weekStart],
    queryFn: () => getWeekSummary(weekStart),
    placeholderData: keepPreviousData,
  });
