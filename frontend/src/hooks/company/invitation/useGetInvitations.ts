import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { TInvitation, TInvitationStatus } from '@/schemas/company/invitation/invitation.schemas';
import { getInvitations } from '@/services/company/invitation.service';

type TUseGetInvitationsParams = {
  search: string;
  status?: TInvitationStatus;
};

export const useGetInvitations = ({ search, status }: TUseGetInvitationsParams) => {
  const query = useInfiniteQuery({
    queryKey: ['invitations', search, status],
    initialPageParam: null as number | null,
    queryFn: ({ pageParam }) => getInvitations(pageParam, search, status),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
    placeholderData: keepPreviousData,
  });

  const invitations: TInvitation[] = query.data?.pages.flatMap((page) => page.invitations) ?? [];
  const totalCount = query.data?.pages[0]?.totalCount ?? 0;

  return {
    ...query,
    invitations,
    totalCount,
  };
};
