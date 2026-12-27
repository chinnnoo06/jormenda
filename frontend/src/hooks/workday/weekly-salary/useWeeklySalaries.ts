import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { upsertWeeklySalaries } from '@/services/workday/weekly-salary.service';
import type { TWeeklySalariesForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';

// Guardado en bloque del corte semanal (weekStartDate = primer día de la semana).
export const useWeeklySalaries = ({ weekStartDate }: { weekStartDate: string }) => {
  const queryClient = useQueryClient();

  const [errorUpsert, setErrorUpsert] = useState<string | null>(null);
  const [successUpsert, setSuccessUpsert] = useState<string | null>(null);

  const upsert = useMutation({
    mutationFn: (data: TWeeklySalariesForm) => upsertWeeklySalaries(weekStartDate, data),
    onMutate: () => {
      setErrorUpsert(null);
      setSuccessUpsert(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpsert(state.error);
      setSuccessUpsert(state.success);
      // El corte (esta semana y el prellenado de la siguiente), el pago estimado del detalle de cada trabajador y la bitácora
      queryClient.invalidateQueries({ queryKey: ['weekly-close'] });
      queryClient.invalidateQueries({ queryKey: ['worker'] });
      queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
    },
  });

  return {
    upsertWeeklySalaries: {
      handleUpsertWeeklySalaries: upsert.mutate,
      loading: upsert.isPending,
      error: errorUpsert,
      success: successUpsert,
    },
  };
};
