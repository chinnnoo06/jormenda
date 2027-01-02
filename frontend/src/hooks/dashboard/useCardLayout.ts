import { useSyncExternalStore } from 'react';

// Debajo de sm (40rem, el de Tailwind) las tablas se ven como tarjetas.
const CARD_LAYOUT_QUERY = '(max-width: 39.99rem)';

const subscribe = (callback: () => void) => {
  const media = window.matchMedia(CARD_LAYOUT_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};

// Se pinta una sola vista (tabla o tarjetas), no las dos ocultando una con CSS: así los campos de una fila (el salario
// del corte) no se registran dos veces en el formulario ni los botones de la fila se duplican.
export const useCardLayout = () => useSyncExternalStore(subscribe, () => window.matchMedia(CARD_LAYOUT_QUERY).matches);
