import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateWeekStart } from '@/services/company/week-start.service';

export const useWeekStart = () => {
  const queryClient = useQueryClient();

  const [errorUpdateWeekStart, setErrorUpdateWeekStart] = useState<string | null>(null);
  const [successUpdateWeekStart, setSuccessUpdateWeekStart] = useState<string | null>(null);

  const update = useMutation({
    mutationFn: updateWeekStart,
    onMutate: () => {
      setErrorUpdateWeekStart(null);
      setSuccessUpdateWeekStart(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateWeekStart(state.error);
      setSuccessUpdateWeekStart(state.success);
      queryClient.invalidateQueries({ queryKey: ['company', 'owner'] });
    },
  });

  return {
    updateWeekStart: {
      handleUpdateWeekStart: update.mutate,
      loading: update.isPending,
      error: errorUpdateWeekStart,
      success: successUpdateWeekStart,
    },
  };
};
