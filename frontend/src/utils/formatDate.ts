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
