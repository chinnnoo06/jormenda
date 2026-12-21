import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createInvitation, revokeInvitation } from '@/services/company/invitation.service';

export const useInvitation = () => {
  const queryClient = useQueryClient();

  const [errorCreate, setErrorCreate] = useState<string | null>(null);
  const [successCreate, setSuccessCreate] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);

  const [errorRevoke, setErrorRevoke] = useState<string | null>(null);
  const [successRevoke, setSuccessRevoke] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: createInvitation,
    onMutate: () => {
      setErrorCreate(null);
      setSuccessCreate(null);
      setLink(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreate(state.error);
      setSuccessCreate(state.success);
      setLink(state.link);
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
    },
  });

  const revoke = useMutation({
    mutationFn: revokeInvitation,
    onMutate: () => {
      setErrorRevoke(null);
      setSuccessRevoke(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorRevoke(state.error);
      setSuccessRevoke(state.success);
      queryClient.invalidateQueries({ queryKey: ['invitations'] });
    },
  });

  return {
    createInvitation: {
      handleCreateInvitation: create.mutate,
      loading: create.isPending,
      error: errorCreate,
      success: successCreate,
      link,
    },
    revokeInvitation: {
      handleRevokeInvitation: revoke.mutate,
      loading: revoke.isPending,
      error: errorRevoke,
      success: successRevoke,
    },
  };
};
