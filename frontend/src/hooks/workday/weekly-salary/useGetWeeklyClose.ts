import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWeeklyClose } from '@/services/workday/weekly-salary.service';

// Resumen del corte (cifras, tendencia y leyenda); la lista va aparte, paginada (useGetWeeklyCloseWorkers).
export const useGetWeeklyClose = ({ weekStart }: { weekStart?: string }) =>
  useQuery({
    queryKey: ['weekly-close', 'summary', weekStart],
    queryFn: () => getWeeklyClose(weekStart),
    placeholderData: keepPreviousData,
  });
