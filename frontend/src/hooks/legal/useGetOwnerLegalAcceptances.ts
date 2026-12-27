import { useQuery } from '@tanstack/react-query';
import { getOwnerLegalAcceptances } from '@/services/legal/legal.service';

export const useGetOwnerLegalAcceptances = () =>
  useQuery({
    queryKey: ['legal', 'owner', 'acceptances'],
    queryFn: getOwnerLegalAcceptances,
  });
