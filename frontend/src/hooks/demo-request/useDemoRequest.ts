import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import type { TDemoRequestFormInput } from '@/schemas/demo-request/demo-request.form.schemas';
import { createDemoRequest } from '@/services/demo-request.service';

export const useDemoRequest = () => {
  const [errorCreateDemoRequest, setErrorCreateDemoRequest] = useState<string | null>(null);
  const [successCreateDemoRequest, setSuccessCreateDemoRequest] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: (data: TDemoRequestFormInput) => createDemoRequest(data),
    onMutate: () => {
      setErrorCreateDemoRequest(null);
      setSuccessCreateDemoRequest(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreateDemoRequest(state.error);
      setSuccessCreateDemoRequest(state.success);
    },
  });

  return {
    createDemoRequest: {
      handleCreateDemoRequest: create.mutate,
      loading: create.isPending,
      error: errorCreateDemoRequest,
      success: successCreateDemoRequest,
      reset: () => setSuccessCreateDemoRequest(null),
    },
  };
};
