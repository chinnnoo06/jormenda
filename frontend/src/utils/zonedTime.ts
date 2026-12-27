// Pasar entre un instante (ISO) y la fecha y hora que marca un reloj en una zona IANA, sin librerías.

const PARTS = (timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

// «2027-01-11T20:30:00.000Z» en America/Mexico_City → { date: '2027-01-11', time: '14:30' }.
export const toZonedParts = (iso: string, timeZone: string) => {
  const parts = Object.fromEntries(PARTS(timeZone).formatToParts(new Date(iso)).map((part) => [part.type, part.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
};

// La fecha y hora de un reloj en la zona → instante ISO. Se ajusta con la diferencia que da la zona en ese momento
// (dos pasadas cubren el cambio de horario de las zonas de la frontera).
export const fromZonedParts = (date: string, time: string, timeZone: string) => {
  const target = Date.parse(`${date}T${time}:00Z`);
  let instant = target;

  for (let pass = 0; pass < 2; pass++) {
    const shown = toZonedParts(new Date(instant).toISOString(), timeZone);
    instant += target - Date.parse(`${shown.date}T${shown.time}:00Z`);
  }

  return new Date(instant).toISOString();
};
