import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { acceptWorkerLegal } from '@/services/legal/legal.service';

export const useWorkerLegal = () => {
  const queryClient = useQueryClient();

  const [errorAccept, setErrorAccept] = useState<string | null>(null);
  const [successAccept, setSuccessAccept] = useState<string | null>(null);

  const accept = useMutation({
    mutationFn: acceptWorkerLegal,
    onMutate: () => {
      setErrorAccept(null);
      setSuccessAccept(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorAccept(state.error);
      setSuccessAccept(state.success);
      // Todo: la sesión (quita pendingLegal y cierra el modal), las versiones aceptadas y lo que falló con 403 mientras faltaba aceptar.
      queryClient.invalidateQueries();
    },
  });

  return {
    accept: {
      handleAccept: accept.mutate,
      loading: accept.isPending,
      error: errorAccept,
      success: successAccept,
    },
  };
};
