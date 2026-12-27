import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getMyRecords } from '@/services/workday/time-record.service';

type TUseGetMyRecordsParams = {
  from: string;
  to: string;
};

// Las marcas del trabajador en un rango (?desde=&hasta=). Al marcar se invalida ['my-workday'], que la incluye.
export const useGetMyRecords = ({ from, to }: TUseGetMyRecordsParams) =>
  useQuery({
    queryKey: ['my-workday', 'records', from, to],
    queryFn: () => getMyRecords(from, to),
    placeholderData: keepPreviousData,
  });
