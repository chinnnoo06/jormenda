import { HiOutlineArrowTrendingUp, HiOutlineBuildingOffice2, HiOutlineCalendarDays, HiOutlineClipboardDocumentCheck, HiOutlineClock, HiOutlineCreditCard, HiOutlineDocumentText } from 'react-icons/hi2';
import type { TNotificationForOwner, TNotificationForWorker } from '@/schemas/notification/notification.schemas';
import type { TNotificationItem } from '@/types/dashboard/notification';
import { CORRECTION_KIND } from '@/utils/data/dashboard/correctionLabels';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { formatDateTime, formatLocalDate, formatLocalWeekDay } from '@/utils/formatDate';
import { addDays } from '@/utils/dashboard/weekStart';

type TNotificationText = Omit<TNotificationItem, 'id' | 'date' | 'read'>;

const text = (data: TNotificationForOwner['data'], key: string) => {
  const value = data[key];
  return typeof value === 'string' ? value : '';
};

// «Cambiar hora · salida del lunes 14 dic.»
const describeCorrection = (correction: NonNullable<TNotificationForOwner['correction']>) =>
  `${CORRECTION_KIND[correction.kind]}${correction.recordType ? ` · ${TIME_RECORD_TYPE_LABEL[correction.recordType].toLowerCase()}` : ''} del ${formatLocalWeekDay(correction.localDate)}.`;

// Registros del trabajador abiertos en un solo día.
const recordsUrl = (workerId: string, date: string) => `/empresa/trabajadores/${workerId}/registros?desde=${date}&hasta=${date}`;

const PLAN_URL = '/empresa/ajustes/plan';

// Título, detalle, icono y destino de cada tipo (el backend solo manda el tipo y sus datos).
const describe = ({ type, data, worker, correction }: TNotificationForOwner): TNotificationText => {
  const workerName = worker?.fullName ?? 'Un trabajador';
  const correctionDetail = correction ? describeCorrection(correction) : undefined;

  switch (type) {
    case 'company_approved':
      return { icon: HiOutlineBuildingOffice2, tone: 'neutral', title: 'Aprobamos tu empresa', detail: 'Tus datos están validados. Escríbenos por WhatsApp para contratar tus lugares.', href: PLAN_URL };
    case 'company_rejected':
      return { icon: HiOutlineBuildingOffice2, tone: 'warning', title: 'Tu empresa no fue aprobada', detail: `Motivo: ${text(data, 'reason')}. Corrige tus datos y envíala de nuevo.`, href: PLAN_URL };
    case 'company_suspended':
      return { icon: HiOutlineBuildingOffice2, tone: 'warning', title: 'Tu empresa fue suspendida', detail: `Motivo: ${text(data, 'reason')}.`, href: '/empresa' };
    case 'company_reactivated':
      return { icon: HiOutlineBuildingOffice2, tone: 'neutral', title: 'Reactivamos tu empresa', detail: 'Ya puedes operar de nuevo.', href: '/empresa' };
    case 'service_expiring_soon':
      return { icon: HiOutlineCreditCard, tone: 'neutral', title: 'Tu servicio está por vencer', detail: `Vence el ${formatLocalDate(text(data, 'endsOn'))}. Renueva por WhatsApp.`, href: PLAN_URL };
    case 'service_grace':
      return {
        icon: HiOutlineCreditCard,
        tone: 'warning',
        title: 'Tu servicio venció',
        detail: `Venció el ${formatLocalDate(text(data, 'endsOn'))}. Tienes hasta el ${formatLocalDate(text(data, 'graceEndsOn'))} para renovar sin perder acceso.`,
        href: PLAN_URL,
      };
    case 'service_expired':
      return { icon: HiOutlineCreditCard, tone: 'warning', title: 'Tu servicio está vencido', detail: 'Solo puedes consultar y tu equipo no puede marcar. Renueva por WhatsApp.', href: PLAN_URL };
    case 'trial_ended':
      return {
        icon: HiOutlineCreditCard,
        tone: 'warning',
        title: 'Terminó tu prueba gratis',
        detail: `Puedes consultar y descargar tu información hasta el ${formatLocalDate(text(data, 'graceEndsOn'))}. Activa tu cuenta y contrata para seguir operando.`,
        href: PLAN_URL,
      };
    case 'trial_locked':
      return { icon: HiOutlineCreditCard, tone: 'warning', title: 'Tu cuenta quedó bloqueada', detail: 'Terminó el plazo de solo consulta de tu prueba. Tus datos se conservan: contrata para volver a operar.', href: PLAN_URL };
    case 'legal_version_published':
      return { icon: HiOutlineDocumentText, tone: 'neutral', title: 'Actualizamos el aviso de privacidad y los términos', detail: 'Léelos y acéptalos para seguir usando Jormenda.', href: '/empresa/ajustes/documentos' };
    case 'correction_requested':
      return { icon: HiOutlineClipboardDocumentCheck, tone: 'neutral', title: `${workerName} pidió una corrección`, detail: correctionDetail, href: '/empresa/correcciones' };
    case 'correction_disputed':
      return {
        icon: HiOutlineClipboardDocumentCheck,
        tone: 'warning',
        title: `${workerName} impugnó tu corrección`,
        detail: correctionDetail && `${correctionDetail} La marca queda «en desacuerdo».`,
        href: worker && correction ? recordsUrl(worker.publicId, correction.localDate) : '/empresa/correcciones',
      };
    case 'workday_auto_closed':
      return {
        icon: HiOutlineClock,
        tone: 'warning',
        title: `La jornada de ${workerName} se cerró sola`,
        detail: `Del ${formatLocalWeekDay(text(data, 'localDate'))}. Confirma la hora de salida en sus registros.`,
        href: worker ? recordsUrl(worker.publicId, text(data, 'localDate')) : undefined,
      };
    case 'overtime_limit_exceeded':
      return {
        icon: HiOutlineArrowTrendingUp,
        tone: 'warning',
        title: `${workerName} pasó lo permitido de horas extra`,
        detail: `Semana del ${formatLocalDate(text(data, 'weekStartDate'))}. Es informativo: revisa su semana.`,
        href: worker ? `/empresa/trabajadores/${worker.publicId}/semana?semana=${text(data, 'weekStartDate')}` : undefined,
      };
  }
};

export const toOwnerNotificationItem = (notification: TNotificationForOwner): TNotificationItem => ({
  ...describe(notification),
  id: notification.publicId,
  date: formatDateTime(notification.createdAt),
  read: notification.readAt !== null,
});

// --- Trabajador ---

const CORRECTIONS_URL = '/trabajador/correcciones';

// Su historial de un rango (máximo 31 días, como el filtro).
const historyUrl = (from: string, to: string) => {
  const maxTo = addDays(from, 30);
  return `/trabajador/historial?desde=${from}&hasta=${to > maxTo ? maxTo : to}`;
};

const describeRange = (from: string, to: string) => (from === to ? `El ${formatLocalDate(from)}.` : `Del ${formatLocalDate(from)} al ${formatLocalDate(to)}.`);

const describeForWorker = ({ type, data, correction }: TNotificationForWorker): TNotificationText => {
  const correctionDetail = correction ? describeCorrection(correction) : '';
  // Pendiente de su respuesta: el patrón la aplicó con otra hora (corrección directa o aprobada con cambios).
  const awaitingResponse = correction?.status === 'awaiting_response';
  const respond = awaitingResponse ? ' Acéptala o impúgnala.' : '';
  const correctionsUrl = awaitingResponse ? `${CORRECTIONS_URL}?estado=esperando-respuesta` : CORRECTIONS_URL;

  switch (type) {
    case 'workday_auto_closed':
      return {
        icon: HiOutlineClock,
        tone: 'warning',
        title: 'Tu jornada se cerró sola',
        detail: `Del ${formatLocalWeekDay(text(data, 'localDate'))}. Si la hora de salida no es correcta, pide una corrección.`,
        href: historyUrl(text(data, 'localDate'), text(data, 'localDate')),
      };
    case 'owner_correction':
      return { icon: HiOutlineClipboardDocumentCheck, tone: awaitingResponse ? 'warning' : 'neutral', title: 'Tu patrón corrigió un registro', detail: `${correctionDetail}${respond}`, href: correctionsUrl };
    case 'correction_resolved':
      if (correction?.status === 'rejected') return { icon: HiOutlineClipboardDocumentCheck, tone: 'warning', title: 'Rechazaron tu solicitud de corrección', detail: `${correctionDetail} Revisa el motivo.`, href: CORRECTIONS_URL };
      if (correction?.status === 'approved') return { icon: HiOutlineClipboardDocumentCheck, tone: 'neutral', title: 'Aprobaron tu solicitud de corrección', detail: correctionDetail, href: CORRECTIONS_URL };
      return { icon: HiOutlineClipboardDocumentCheck, tone: awaitingResponse ? 'warning' : 'neutral', title: 'Aprobaron tu solicitud con otra hora', detail: `${correctionDetail}${respond}`, href: correctionsUrl };
    case 'incident_registered':
      return {
        icon: HiOutlineCalendarDays,
        tone: 'neutral',
        title: `Tu patrón registró: ${text(data, 'incidentType') || 'una incidencia'}`,
        detail: describeRange(text(data, 'startDate'), text(data, 'endDate')),
        href: historyUrl(text(data, 'startDate'), text(data, 'endDate')),
      };
    case 'incident_voided':
      return {
        icon: HiOutlineCalendarDays,
        tone: 'neutral',
        title: `Tu patrón anuló: ${text(data, 'incidentType') || 'una incidencia'}`,
        detail: describeRange(text(data, 'startDate'), text(data, 'endDate')),
        href: historyUrl(text(data, 'startDate'), text(data, 'endDate')),
      };
  }
};

export const toWorkerNotificationItem = (notification: TNotificationForWorker): TNotificationItem => ({
  ...describeForWorker(notification),
  id: notification.publicId,
  date: formatDateTime(notification.createdAt),
  read: notification.readAt !== null,
});
