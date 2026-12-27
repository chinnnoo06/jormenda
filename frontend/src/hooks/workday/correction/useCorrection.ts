import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { approveCorrection, approveVoidCorrection, approveWorkdayCorrection, rejectCorrection } from '@/services/workday/correction.service';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import type { TApproveCorrectionForm, TApproveWorkdayCorrectionForm, TRejectCorrectionForm } from '@/schemas/workday/correction/correction.form.schemas';

type TApproveVariables = { correction: TCorrection; data: TApproveCorrectionForm };
type TApproveWorkdayVariables = { correction: TCorrection; data: TApproveWorkdayCorrectionForm };
type TRejectVariables = { correction: TCorrection; data: TRejectCorrectionForm };

// Resolver las solicitudes de la bandeja (de cualquier trabajador).
export const useCorrection = () => {
  const queryClient = useQueryClient();

  const [errorApprove, setErrorApprove] = useState<string | null>(null);
  const [successApprove, setSuccessApprove] = useState<string | null>(null);

  const [errorReject, setErrorReject] = useState<string | null>(null);
  const [successReject, setSuccessReject] = useState<string | null>(null);

  // La bandeja, el contador y el historial de la marca; al aprobar, también sus registros y semanas, el corte y la bitácora.
  const invalidateApproved = (correction: TCorrection) => {
    queryClient.invalidateQueries({ queryKey: ['corrections'] });
    queryClient.invalidateQueries({ queryKey: ['worker', correction.worker.publicId] });
    queryClient.invalidateQueries({ queryKey: ['weekly-close'] });
    queryClient.invalidateQueries({ queryKey: ['workers', 'today'] });
    queryClient.invalidateQueries({ queryKey: ['workers', 'week-hours'] });
    queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
  };

  const onApproveMutate = () => {
    setErrorApprove(null);
    setSuccessApprove(null);
  };

  const onApproveSuccess = (state: { error: string; success: string }, correction: TCorrection) => {
    if (state.error) return setErrorApprove(state.error);
    setSuccessApprove(state.success);
    invalidateApproved(correction);
  };

  const approve = useMutation({
    mutationFn: ({ correction, data }: TApproveVariables) => approveCorrection(correction.publicId, correction.timeZone, data),
    onMutate: onApproveMutate,
    onSuccess: (state, { correction }) => onApproveSuccess(state, correction),
  });

  const approveWorkday = useMutation({
    mutationFn: ({ correction, data }: TApproveWorkdayVariables) => approveWorkdayCorrection(correction.publicId, correction.timeZone, data),
    onMutate: onApproveMutate,
    onSuccess: (state, { correction }) => onApproveSuccess(state, correction),
  });

  const approveVoid = useMutation({
    mutationFn: (correction: TCorrection) => approveVoidCorrection(correction.publicId),
    onMutate: onApproveMutate,
    onSuccess: (state, correction) => onApproveSuccess(state, correction),
  });

  const reject = useMutation({
    mutationFn: ({ correction, data }: TRejectVariables) => rejectCorrection(correction.publicId, data),
    onMutate: () => {
      setErrorReject(null);
      setSuccessReject(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorReject(state.error);
      setSuccessReject(state.success);
      queryClient.invalidateQueries({ queryKey: ['corrections'] });
    },
  });

  return {
    approveCorrection: {
      handleApprove: approve.mutate,
      handleApproveWorkday: approveWorkday.mutate,
      handleApproveVoid: approveVoid.mutate,
      loading: approve.isPending || approveWorkday.isPending || approveVoid.isPending,
      error: errorApprove,
      success: successApprove,
    },
    rejectCorrection: {
      handleReject: reject.mutate,
      loading: reject.isPending,
      error: errorReject,
      success: successReject,
    },
  };
};
