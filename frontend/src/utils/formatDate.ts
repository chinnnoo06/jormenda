import { MEXICO_TIME_ZONES } from '@/utils/data/dashboard/formOptions';

const DATE_TIME = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' });

// «20 dic 2026, 14:30», en la zona horaria del navegador.
export const formatDateTime = (iso: string) => DATE_TIME.format(new Date(iso));

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// «2027-01-17» → «17 ene 2027». Es una fecha local, sin hora: no pasa por Date para que la zona del navegador no la mueva.
export const formatLocalDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

const DAY = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });

// Un instante (ISO) como fecha, en la zona horaria del navegador: «20 dic 2026».
export const formatDay = (iso: string) => DAY.format(new Date(iso)).replace(/\./g, '');

// La fecha de hoy («2027-01-17») en la zona horaria de la empresa.
export const todayIn = (timeZone: string) => new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());

// Un instante (ISO) como hora en la zona dada: «14:30».
export const formatTimeIn = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('es-MX', { timeStyle: 'short', hourCycle: 'h23', timeZone }).format(new Date(iso));

// La hora de una marca en su propia zona. Si en la zona actual de la empresa sería otra hora (la empresa cambió de zona
// después), se agrega el nombre de la zona: «14:30 hora Centro (Ciudad de México)», igual que en los reportes.
export const formatRecordTime = (iso: string, timeZone: string, companyTimeZone: string) => {
  const time = formatTimeIn(iso, timeZone);
  if (time === formatTimeIn(iso, companyTimeZone)) return time;

  const zone = MEXICO_TIME_ZONES.find((item) => item.value === timeZone)?.label ?? timeZone;
  return `${time} hora ${zone}`;
};

const WEEK_DAYS_SHORT = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

// «2027-01-11» → «lun 11 ene». Fecha local: se calcula en UTC para que la zona del navegador no la mueva.
export const formatLocalWeekDay = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return `${WEEK_DAYS_SHORT[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]} ${day} ${MONTHS[month - 1]}`;
};

const WEEK_DAYS_LONG = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS_LONG = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// «2027-01-11» → «lunes 11 de enero de 2027». Fecha local, en UTC como formatLocalWeekDay.
export const formatLocalDateLong = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return `${WEEK_DAYS_LONG[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]} ${day} de ${MONTHS_LONG[month - 1]} de ${year}`;
};
