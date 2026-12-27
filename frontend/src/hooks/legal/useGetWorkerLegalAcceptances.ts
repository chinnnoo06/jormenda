import { useQuery } from '@tanstack/react-query';
import { getWorkerLegalAcceptances } from '@/services/legal/legal.service';

export const useGetWorkerLegalAcceptances = () =>
  useQuery({
    queryKey: ['legal', 'worker', 'acceptances'],
    queryFn: getWorkerLegalAcceptances,
  });
