import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createServicePeriod, updateServicePeriodNote, voidServicePeriod } from '@/services/company/service-period.service';
import type { TCreateServicePeriodForm, TUpdateServicePeriodNoteForm, TVoidServicePeriodForm } from '@/schemas/company/service-period/service-period.form.schemas';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';

type TServicePeriodVariables<TData> = {
  servicePeriodId: TServicePeriodForAdmin['id'];
  data: TData;
};

export const useServicePeriod = ({ companyId }: { companyId: number }) => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['company', companyId] });
    queryClient.invalidateQueries({ queryKey: ['companies'] });
    queryClient.invalidateQueries({ queryKey: ['audit-logs', companyId] });
    queryClient.invalidateQueries({ queryKey: ['catalog', 'pricing'] });
  };

  const [errorCreateServicePeriod, setErrorCreateServicePeriod] = useState<string | null>(null);
  const [successCreateServicePeriod, setSuccessCreateServicePeriod] = useState<string | null>(null);

  const [errorVoidServicePeriod, setErrorVoidServicePeriod] = useState<string | null>(null);
  const [successVoidServicePeriod, setSuccessVoidServicePeriod] = useState<string | null>(null);

  const [errorUpdateServicePeriodNote, setErrorUpdateServicePeriodNote] = useState<string | null>(null);
  const [successUpdateServicePeriodNote, setSuccessUpdateServicePeriodNote] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: (data: TCreateServicePeriodForm) => createServicePeriod(companyId, data),
    onMutate: () => {
      setErrorCreateServicePeriod(null);
      setSuccessCreateServicePeriod(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreateServicePeriod(state.error);
      setSuccessCreateServicePeriod(state.success);
      invalidate();
    },
  });

  const voidPeriod = useMutation({
    mutationFn: ({ servicePeriodId, data }: TServicePeriodVariables<TVoidServicePeriodForm>) => voidServicePeriod(companyId, servicePeriodId, data),
    onMutate: () => {
      setErrorVoidServicePeriod(null);
      setSuccessVoidServicePeriod(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorVoidServicePeriod(state.error);
      setSuccessVoidServicePeriod(state.success);
      invalidate();
    },
  });

  const updateNote = useMutation({
    mutationFn: ({ servicePeriodId, data }: TServicePeriodVariables<TUpdateServicePeriodNoteForm>) => updateServicePeriodNote(companyId, servicePeriodId, data),
    onMutate: () => {
      setErrorUpdateServicePeriodNote(null);
      setSuccessUpdateServicePeriodNote(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateServicePeriodNote(state.error);
      setSuccessUpdateServicePeriodNote(state.success);
      invalidate();
    },
  });

  return {
    createServicePeriod: {
      handleCreateServicePeriod: create.mutate,
      loading: create.isPending,
      error: errorCreateServicePeriod,
      success: successCreateServicePeriod,
    },
    voidServicePeriod: {
      handleVoidServicePeriod: voidPeriod.mutate,
      loading: voidPeriod.isPending,
      error: errorVoidServicePeriod,
      success: successVoidServicePeriod,
    },
    updateServicePeriodNote: {
      handleUpdateServicePeriodNote: updateNote.mutate,
      loading: updateNote.isPending,
      error: errorUpdateServicePeriodNote,
      success: successUpdateServicePeriodNote,
    },
  };
};
