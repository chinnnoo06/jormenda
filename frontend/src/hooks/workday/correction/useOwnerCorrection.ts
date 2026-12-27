import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addRecord, addWorkday, changeRecordTime, voidWorkday } from '@/services/workday/correction.service';
import type { TAddRecordForm, TAddWorkdayForm, TChangeTimeForm, TVoidWorkdayForm } from '@/schemas/workday/correction/correction.form.schemas';

type TChangeTimeVariables = { timeRecordId: string; timeZone: string; data: TChangeTimeForm };
type TAddRecordVariables = { localDate: string; timeZone: string; data: TAddRecordForm };
type TAddWorkdayVariables = { timeZone: string; data: TAddWorkdayForm };
type TVoidWorkdayVariables = { timeRecordId: string; data: TVoidWorkdayForm };

// Correcciones directas del dueño: se aplican de inmediato y el trabajador puede aceptarlas o impugnarlas.
export const useOwnerCorrection = ({ workerId }: { workerId: string }) => {
  const queryClient = useQueryClient();

  const [errorChangeTime, setErrorChangeTime] = useState<string | null>(null);
  const [successChangeTime, setSuccessChangeTime] = useState<string | null>(null);

  const [errorAddRecord, setErrorAddRecord] = useState<string | null>(null);
  const [successAddRecord, setSuccessAddRecord] = useState<string | null>(null);

  const [errorAddWorkday, setErrorAddWorkday] = useState<string | null>(null);
  const [successAddWorkday, setSuccessAddWorkday] = useState<string | null>(null);

  const [errorVoidWorkday, setErrorVoidWorkday] = useState<string | null>(null);
  const [successVoidWorkday, setSuccessVoidWorkday] = useState<string | null>(null);

  // Sus registros y semanas (se recalculan), el corte semanal (sus horas), las correcciones y la bitácora.
  const invalidateWorkday = () => {
    queryClient.invalidateQueries({ queryKey: ['worker', workerId] });
    queryClient.invalidateQueries({ queryKey: ['weekly-close'] });
    queryClient.invalidateQueries({ queryKey: ['workers', 'today'] });
    queryClient.invalidateQueries({ queryKey: ['workers', 'week-hours'] });
    queryClient.invalidateQueries({ queryKey: ['corrections'] });
    queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
  };

  const changeTime = useMutation({
    mutationFn: ({ timeRecordId, timeZone, data }: TChangeTimeVariables) => changeRecordTime(workerId, timeRecordId, timeZone, data),
    onMutate: () => {
      setErrorChangeTime(null);
      setSuccessChangeTime(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorChangeTime(state.error);
      setSuccessChangeTime(state.success);
      invalidateWorkday();
    },
  });

  const addMissingRecord = useMutation({
    mutationFn: ({ localDate, timeZone, data }: TAddRecordVariables) => addRecord(workerId, localDate, timeZone, data),
    onMutate: () => {
      setErrorAddRecord(null);
      setSuccessAddRecord(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorAddRecord(state.error);
      setSuccessAddRecord(state.success);
      invalidateWorkday();
    },
  });

  const addMissingWorkday = useMutation({
    mutationFn: ({ timeZone, data }: TAddWorkdayVariables) => addWorkday(workerId, timeZone, data),
    onMutate: () => {
      setErrorAddWorkday(null);
      setSuccessAddWorkday(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorAddWorkday(state.error);
      setSuccessAddWorkday(state.success);
      invalidateWorkday();
    },
  });

  const voidOneWorkday = useMutation({
    mutationFn: ({ timeRecordId, data }: TVoidWorkdayVariables) => voidWorkday(workerId, timeRecordId, data),
    onMutate: () => {
      setErrorVoidWorkday(null);
      setSuccessVoidWorkday(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorVoidWorkday(state.error);
      setSuccessVoidWorkday(state.success);
      invalidateWorkday();
    },
  });

  return {
    changeTime: {
      handleChangeTime: changeTime.mutate,
      loading: changeTime.isPending,
      error: errorChangeTime,
      success: successChangeTime,
    },
    addRecord: {
      handleAddRecord: addMissingRecord.mutate,
      loading: addMissingRecord.isPending,
      error: errorAddRecord,
      success: successAddRecord,
    },
    addWorkday: {
      handleAddWorkday: addMissingWorkday.mutate,
      loading: addMissingWorkday.isPending,
      error: errorAddWorkday,
      success: successAddWorkday,
    },
    voidWorkday: {
      handleVoidWorkday: voidOneWorkday.mutate,
      loading: voidOneWorkday.isPending,
      error: errorVoidWorkday,
      success: successVoidWorkday,
    },
  };
};
