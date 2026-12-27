import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWorkerIncidents } from '@/services/workday/incident.service';

type TUseGetWorkerIncidentsParams = {
  workerId: string;
  from: string;
  to: string;
};

export const useGetWorkerIncidents = ({ workerId, from, to }: TUseGetWorkerIncidentsParams) =>
  useQuery({
    queryKey: ['worker', workerId, 'incidents', from, to],
    queryFn: () => getWorkerIncidents(workerId, from, to),
    placeholderData: keepPreviousData,
  });
