import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TCompanyInList } from '@/schemas/company/company.schemas';
import { getCompanies } from '@/services/company/company.service';
import type { TCompanyStatusFilter } from '@/types/company';

type TUseGetCompaniesParams = {
  search: string;
  filter?: TCompanyStatusFilter;
};

export const useGetCompanies = ({ search, filter }: TUseGetCompaniesParams) => {
  const query = useInfiniteQuery({
    queryKey: ['companies', search, filter],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getCompanies(pageParam, search, filter),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
  });

  const companies: TCompanyInList[] = query.data?.pages.flatMap((page) => page.companies) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    companies,
    totalCount,
  };
};
