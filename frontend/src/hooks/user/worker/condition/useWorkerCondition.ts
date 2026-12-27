import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createWorkerCondition, endWorkerCondition, updateCurrentWorkerCondition } from '@/services/user/worker/condition.service';
import type { TEndWorkerConditionForm, TWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';

export const useWorkerCondition = ({ workerId }: { workerId: string }) => {
  const queryClient = useQueryClient();

  const [errorCreate, setErrorCreate] = useState<string | null>(null);
  const [successCreate, setSuccessCreate] = useState<string | null>(null);

  const [errorUpdate, setErrorUpdate] = useState<string | null>(null);
  const [successUpdate, setSuccessUpdate] = useState<string | null>(null);

  const [errorEnd, setErrorEnd] = useState<string | null>(null);
  const [successEnd, setSuccessEnd] = useState<string | null>(null);

  // El detalle (condición vigente), el historial y los avisos de sus semanas; y la bitácora.
  const invalidateConditions = () => {
    queryClient.invalidateQueries({ queryKey: ['worker', workerId] });
    queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
  };

  const create = useMutation({
    mutationFn: (data: TWorkerConditionForm) => createWorkerCondition(workerId, data),
    onMutate: () => {
      setErrorCreate(null);
      setSuccessCreate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreate(state.error);
      setSuccessCreate(state.success);
      invalidateConditions();
    },
  });

  const update = useMutation({
    mutationFn: (data: TWorkerConditionForm) => updateCurrentWorkerCondition(workerId, data),
    onMutate: () => {
      setErrorUpdate(null);
      setSuccessUpdate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdate(state.error);
      setSuccessUpdate(state.success);
      invalidateConditions();
    },
  });

  const end = useMutation({
    mutationFn: (data: TEndWorkerConditionForm) => endWorkerCondition(workerId, data),
    onMutate: () => {
      setErrorEnd(null);
      setSuccessEnd(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorEnd(state.error);
      setSuccessEnd(state.success);
      invalidateConditions();
    },
  });

  return {
    createCondition: {
      handleCreateCondition: create.mutate,
      loading: create.isPending,
      error: errorCreate,
      success: successCreate,
    },
    updateCondition: {
      handleUpdateCondition: update.mutate,
      loading: update.isPending,
      error: errorUpdate,
      success: successUpdate,
    },
    endCondition: {
      handleEndCondition: end.mutate,
      loading: end.isPending,
      error: errorEnd,
      success: successEnd,
    },
  };
};
