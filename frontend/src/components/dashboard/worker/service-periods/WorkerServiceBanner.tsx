import type { TServiceStatus } from '@/schemas/company/service-period/service-period.schemas';
import { Notice } from '../../ui/feedback/Notice';

// Aviso del servicio en la app del trabajador: solo cuando está vencido (consulta, pero no marca). Por vencer y en gracia no
// se le avisa. El estado llega de la sesión por el layout: sin fechas, porque GET /company/plan es del dueño.
export const WorkerServiceBanner = ({ serviceStatus }: { serviceStatus: TServiceStatus | null }) =>
  serviceStatus === 'expired' ? (
    <Notice title="El servicio de tu empresa venció">Puedes consultar tus horas, pero por ahora no puedes marcar ni pedir correcciones. Habla con tu patrón.</Notice>
  ) : null;
