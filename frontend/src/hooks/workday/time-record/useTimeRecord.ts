import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTimeRecord } from '@/services/workday/time-record.service';

// Las marcas del trabajador (entrada, descansos y salida).
export const useTimeRecord = () => {
  const queryClient = useQueryClient();

  const [errorCreate, setErrorCreate] = useState<string | null>(null);
  const [successCreate, setSuccessCreate] = useState<string | null>(null);

  const createRecord = useMutation({
    mutationFn: createTimeRecord,
    onMutate: () => {
      setErrorCreate(null);
      setSuccessCreate(null);
    },
    onSuccess: (state) => {
      // Hoy, su semana y su historial. También si falla: un error de secuencia quiere decir que la pantalla quedó vieja
      // (marcó desde otro dispositivo o se cerró sola la jornada).
      queryClient.invalidateQueries({ queryKey: ['my-workday'] });
      if (state.error) return setErrorCreate(state.error);
      setSuccessCreate(state.success);
    },
  });

  return {
    createRecord: {
      handleCreate: createRecord.mutate,
      loading: createRecord.isPending,
      error: errorCreate,
      success: successCreate,
    },
  };
};
