import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWorkerRecords } from '@/services/workday/time-record.service';

type TUseGetWorkerRecordsParams = {
  workerId: string;
  from: string;
  to: string;
};

export const useGetWorkerRecords = ({ workerId, from, to }: TUseGetWorkerRecordsParams) =>
  useQuery({
    queryKey: ['worker', workerId, 'records', from, to],
    queryFn: () => getWorkerRecords(workerId, from, to),
    placeholderData: keepPreviousData,
  });
