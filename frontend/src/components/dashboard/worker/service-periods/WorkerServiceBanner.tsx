import type { TServiceStatus } from '@/schemas/company/service-period/service-period.schemas';
import { Notice } from '../../ui/feedback/Notice';

// Aviso del servicio en la app del trabajador: solo cuando consulta pero no marca (servicio vencido o prueba terminada).
// Por vencer, en gracia y la prueba no se le avisan. El estado llega de la sesión: sin fechas, porque GET /company/plan es del dueño.
export const WorkerServiceBanner = ({ serviceStatus }: { serviceStatus: TServiceStatus }) => {
  if (serviceStatus === 'expired') {
    return <Notice title="El servicio de tu empresa venció">Puedes consultar tus horas, pero por ahora no puedes marcar ni pedir correcciones. Habla con tu patrón.</Notice>;
  }
  if (serviceStatus === 'trial_read_only') {
    return <Notice title="Terminó la prueba de tu empresa">Puedes consultar tus horas, pero por ahora no puedes marcar ni pedir correcciones. Habla con tu patrón.</Notice>;
  }
  return null;
};
