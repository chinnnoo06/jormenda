import { useQueryClient } from '@tanstack/react-query';
import { useOnline } from '@/hooks/dashboard/useOnline';
import { formatLocalDate, formatTimeIn, todayIn } from '@/utils/formatDate';
import { Notice } from '../../ui/feedback/Notice';

// «de las 14:32» si los datos son de hoy; si no, «del 26 dic 2026 a las 14:32». En la zona de la empresa.
const formatUpdatedAt = (timestamp: number, timeZone: string) => {
  const iso = new Date(timestamp).toISOString();
  const date = new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date(timestamp));
  const time = formatTimeIn(iso, timeZone);
  return date === todayIn(timeZone) ? `de las ${time}` : `del ${formatLocalDate(date)} a las ${time}`;
};

// Sin conexión, la app del trabajador muestra lo último que guardó en el dispositivo. La hora es la de la consulta más
// reciente de su jornada (sin red no llegan datos nuevos, así que no cambia mientras se ve el aviso).
export const WorkerOfflineBanner = ({ timeZone }: { timeZone: string }) => {
  const online = useOnline();
  const queryClient = useQueryClient();

  if (online) return null;

  const updatedAt = Math.max(0, ...queryClient.getQueryCache().findAll({ queryKey: ['my-workday'] }).map((query) => query.state.dataUpdatedAt));

  return (
    <Notice title={updatedAt ? `Sin conexión · datos ${formatUpdatedAt(updatedAt, timeZone)}` : 'Sin conexión'}>
      Puedes consultar lo que ya se había cargado en este dispositivo. Para marcar o pedir correcciones necesitas internet; todo se actualiza solo cuando vuelva la señal.
    </Notice>
  );
};
