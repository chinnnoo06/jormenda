import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWorkerWeekSummary } from '@/services/workday/daily-summary.service';

type TUseGetWorkerWeekSummaryParams = {
  workerId: string;
  weekStart?: string;
};

export const useGetWorkerWeekSummary = ({ workerId, weekStart }: TUseGetWorkerWeekSummaryParams) =>
  useQuery({
    queryKey: ['worker', workerId, 'summary', weekStart],
    queryFn: () => getWorkerWeekSummary(workerId, weekStart),
    placeholderData: keepPreviousData,
  });
