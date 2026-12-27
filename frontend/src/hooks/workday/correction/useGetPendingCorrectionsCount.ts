import { useQuery } from '@tanstack/react-query';
import { getPendingCorrectionsCount } from '@/services/workday/correction.service';

const POLL_INTERVAL = 60 * 1000;

// Solicitudes por revisar (GET /corrections/pending-count): el contador del menú y la cifra del inicio leen esta misma
// consulta. Al abrir el panel, cada minuto y al volver a la pestaña, como el de notificaciones.
export const useGetPendingCorrectionsCount = ({ enabled }: { enabled: boolean }) =>
  useQuery({
    queryKey: ['corrections', 'pending-count'],
    queryFn: getPendingCorrectionsCount,
    staleTime: 0,
    refetchInterval: POLL_INTERVAL,
    refetchOnWindowFocus: true,
    enabled,
  });
