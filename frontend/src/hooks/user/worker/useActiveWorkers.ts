import { useMutation } from '@tanstack/react-query';
import { getAllActiveWorkers } from '@/services/user/worker/worker.service';

// «Todos los activos» del reporte: se piden al hacer clic (la lista de trabajadores llega de 10 en 10).
export const useActiveWorkers = () => {
  const load = useMutation({
    mutationFn: getAllActiveWorkers,
  });

  return {
    handleLoadActiveWorkers: load.mutate,
    loading: load.isPending,
    error: load.isError,
  };
};
