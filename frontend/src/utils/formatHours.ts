// Horas decimales a «h:mm h» (7.58 → «7:35 h»), como se escriben las horas en Jormenda.
export const formatHours = (value: number) => {
  const hours = Math.floor(value);
  const minutes = Math.round((value - hours) * 60);
  return `${hours}:${String(minutes).padStart(2, '0')} h`;
};

// Minutos a «h:mm» (465 → «7:45»). El backend manda todas las duraciones en minutos.
export const formatMinutes = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
