import { useQuery } from '@tanstack/react-query';
import { getWorkerConditions } from '@/services/user/worker/condition.service';

export const useGetWorkerConditions = ({ workerId }: { workerId: string }) =>
  useQuery({
    queryKey: ['worker', workerId, 'conditions'],
    queryFn: () => getWorkerConditions(workerId),
  });
