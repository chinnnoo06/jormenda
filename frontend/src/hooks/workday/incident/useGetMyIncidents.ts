import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getMyIncidents } from '@/services/workday/incident.service';

type TUseGetMyIncidentsParams = {
  from: string;
  to: string;
};

// Sus incidencias del rango del historial (?desde=&hasta=).
export const useGetMyIncidents = ({ from, to }: TUseGetMyIncidentsParams) =>
  useQuery({
    queryKey: ['my-workday', 'incidents', from, to],
    queryFn: () => getMyIncidents(from, to),
    placeholderData: keepPreviousData,
  });
