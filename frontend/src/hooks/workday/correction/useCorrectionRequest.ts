import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { requestAddRecord, requestAddWorkday, requestChangeTime, requestVoidWorkday } from '@/services/workday/correction.service';
import type { TAddRecordForm, TAddWorkdayForm, TChangeTimeForm, TVoidWorkdayForm } from '@/schemas/workday/correction/correction.form.schemas';

type TChangeTimeVariables = { timeRecordId: string; timeZone: string; data: TChangeTimeForm };
type TAddRecordVariables = { localDate: string; timeZone: string; data: TAddRecordForm };
type TAddWorkdayVariables = { timeZone: string; data: TAddWorkdayForm };
type TVoidWorkdayVariables = { timeRecordId: string; data: TVoidWorkdayForm };

// Solicitudes de corrección del trabajador: quedan pendientes hasta que su patrón las apruebe o rechace.
export const useCorrectionRequest = () => {
  const queryClient = useQueryClient();

  const [errorChangeTime, setErrorChangeTime] = useState<string | null>(null);
  const [successChangeTime, setSuccessChangeTime] = useState<string | null>(null);

  const [errorAddRecord, setErrorAddRecord] = useState<string | null>(null);
  const [successAddRecord, setSuccessAddRecord] = useState<string | null>(null);

  const [errorAddWorkday, setErrorAddWorkday] = useState<string | null>(null);
  const [successAddWorkday, setSuccessAddWorkday] = useState<string | null>(null);

  const [errorVoidWorkday, setErrorVoidWorkday] = useState<string | null>(null);
  const [successVoidWorkday, setSuccessVoidWorkday] = useState<string | null>(null);

  // Todo lo suyo cuelga de ['my-workday']: sus marcas, su historial y sus correcciones.
  const invalidateMyWorkday = () => queryClient.invalidateQueries({ queryKey: ['my-workday'] });

  const changeTime = useMutation({
    mutationFn: ({ timeRecordId, timeZone, data }: TChangeTimeVariables) => requestChangeTime(timeRecordId, timeZone, data),
    onMutate: () => {
      setErrorChangeTime(null);
      setSuccessChangeTime(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorChangeTime(state.error);
      setSuccessChangeTime(state.success);
      invalidateMyWorkday();
    },
  });

  const addMissingRecord = useMutation({
    mutationFn: ({ localDate, timeZone, data }: TAddRecordVariables) => requestAddRecord(localDate, timeZone, data),
    onMutate: () => {
      setErrorAddRecord(null);
      setSuccessAddRecord(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorAddRecord(state.error);
      setSuccessAddRecord(state.success);
      invalidateMyWorkday();
    },
  });

  const addMissingWorkday = useMutation({
    mutationFn: ({ timeZone, data }: TAddWorkdayVariables) => requestAddWorkday(timeZone, data),
    onMutate: () => {
      setErrorAddWorkday(null);
      setSuccessAddWorkday(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorAddWorkday(state.error);
      setSuccessAddWorkday(state.success);
      invalidateMyWorkday();
    },
  });

  const voidOneWorkday = useMutation({
    mutationFn: ({ timeRecordId, data }: TVoidWorkdayVariables) => requestVoidWorkday(timeRecordId, data),
    onMutate: () => {
      setErrorVoidWorkday(null);
      setSuccessVoidWorkday(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorVoidWorkday(state.error);
      setSuccessVoidWorkday(state.success);
      invalidateMyWorkday();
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
