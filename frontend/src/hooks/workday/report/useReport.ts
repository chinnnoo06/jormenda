import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { downloadMyReport, downloadWorkerReport, downloadWorkersReport } from '@/services/workday/report.service';
import type { TMyReportForm, TWorkerReportForm, TWorkersReportForm } from '@/schemas/workday/report/report.form.schemas';

// Descargar no cambia datos: no invalida nada.
export const useReport = () => {
  const [errorWorker, setErrorWorker] = useState<string | null>(null);
  const [successWorker, setSuccessWorker] = useState<string | null>(null);

  const [errorWorkers, setErrorWorkers] = useState<string | null>(null);
  const [successWorkers, setSuccessWorkers] = useState<string | null>(null);

  const [errorMine, setErrorMine] = useState<string | null>(null);
  const [successMine, setSuccessMine] = useState<string | null>(null);

  const worker = useMutation({
    mutationFn: (data: TWorkerReportForm) => downloadWorkerReport(data),
    onMutate: () => {
      setErrorWorker(null);
      setSuccessWorker(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorWorker(state.error);
      setSuccessWorker(state.success);
    },
  });

  const workers = useMutation({
    mutationFn: (data: TWorkersReportForm) => downloadWorkersReport(data),
    onMutate: () => {
      setErrorWorkers(null);
      setSuccessWorkers(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorWorkers(state.error);
      setSuccessWorkers(state.success);
    },
  });

  const mine = useMutation({
    mutationFn: (data: TMyReportForm) => downloadMyReport(data),
    onMutate: () => {
      setErrorMine(null);
      setSuccessMine(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorMine(state.error);
      setSuccessMine(state.success);
    },
  });

  return {
    downloadWorkerReport: {
      handleDownloadWorkerReport: worker.mutate,
      loading: worker.isPending,
      error: errorWorker,
      success: successWorker,
    },
    downloadWorkersReport: {
      handleDownloadWorkersReport: workers.mutate,
      loading: workers.isPending,
      error: errorWorkers,
      success: successWorkers,
    },
    downloadMyReport: {
      handleDownloadMyReport: mine.mutate,
      loading: mine.isPending,
      error: errorMine,
      success: successMine,
    },
  };
};
