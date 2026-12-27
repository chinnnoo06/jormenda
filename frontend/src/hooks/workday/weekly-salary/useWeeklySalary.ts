import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { upsertWeeklySalary } from '@/services/workday/weekly-salary.service';
import type { TWeeklySalaryForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';

type TUseWeeklySalaryParams = {
  workerId: string;
  weekStartDate: string;
};

export const useWeeklySalary = ({ workerId, weekStartDate }: TUseWeeklySalaryParams) => {
  const queryClient = useQueryClient();

  const [errorUpsert, setErrorUpsert] = useState<string | null>(null);
  const [successUpsert, setSuccessUpsert] = useState<string | null>(null);

  const upsert = useMutation({
    mutationFn: (data: TWeeklySalaryForm) => upsertWeeklySalary(workerId, weekStartDate, data),
    onMutate: () => {
      setErrorUpsert(null);
      setSuccessUpsert(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpsert(state.error);
      setSuccessUpsert(state.success);
      // El pago estimado y el costo del aviso de descanso trabajado salen del resumen
      queryClient.invalidateQueries({ queryKey: ['worker', workerId, 'summary'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-close'] });
      queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
    },
  });

  return {
    upsertWeeklySalary: {
      handleUpsertWeeklySalary: upsert.mutate,
      loading: upsert.isPending,
      error: errorUpsert,
      success: successUpsert,
    },
  };
};
