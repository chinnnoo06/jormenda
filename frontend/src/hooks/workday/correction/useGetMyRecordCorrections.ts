import { useQuery } from '@tanstack/react-query';
import { getMyRecordCorrections } from '@/services/workday/correction.service';

type TUseGetMyRecordCorrectionsParams = {
  timeRecordId: string;
  enabled: boolean;
};

// Se pide al abrir el historial de una de sus marcas.
export const useGetMyRecordCorrections = ({ timeRecordId, enabled }: TUseGetMyRecordCorrectionsParams) =>
  useQuery({
    queryKey: ['my-workday', 'corrections', 'record', timeRecordId],
    queryFn: () => getMyRecordCorrections(timeRecordId),
    enabled,
  });
