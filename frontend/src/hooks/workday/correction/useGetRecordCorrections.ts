import { useQuery } from '@tanstack/react-query';
import { getRecordCorrections } from '@/services/workday/correction.service';

type TUseGetRecordCorrectionsParams = {
  timeRecordId: string;
  enabled: boolean;
};

// Se pide al abrir el historial de la marca.
export const useGetRecordCorrections = ({ timeRecordId, enabled }: TUseGetRecordCorrectionsParams) =>
  useQuery({
    queryKey: ['corrections', 'record', timeRecordId],
    queryFn: () => getRecordCorrections(timeRecordId),
    enabled,
  });
