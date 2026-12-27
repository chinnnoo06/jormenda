import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { respondToCorrection } from '@/services/workday/correction.service';
import type { TCorrection, TCorrectionResponse } from '@/schemas/workday/correction/correction.schemas';
import type { TRespondCorrectionForm } from '@/schemas/workday/correction/correction.form.schemas';

type TRespondVariables = { correction: TCorrection; response: TCorrectionResponse; data: TRespondCorrectionForm };

// El trabajador acepta o impugna una corrección de su patrón.
export const useCorrectionResponse = () => {
  const queryClient = useQueryClient();

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const respond = useMutation({
    mutationFn: ({ correction, response, data }: TRespondVariables) => respondToCorrection(correction.publicId, response, data),
    onMutate: () => {
      setError(null);
      setSuccess(null);
    },
    onSuccess: (state) => {
      if (state.error) return setError(state.error);
      setSuccess(state.success);
      // Sus correcciones y sus marcas (al impugnar quedan "en desacuerdo").
      queryClient.invalidateQueries({ queryKey: ['my-workday'] });
      queryClient.invalidateQueries({ queryKey: ['notifications', 'worker'] });
    },
  });

  return {
    handleRespond: respond.mutate,
    loading: respond.isPending,
    error,
    success,
  };
};
