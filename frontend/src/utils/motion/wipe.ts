// Título que se descubre palabra por palabra con el scroll: entre `start` y `end` del recorrido se encienden todas, y
// cada una se encima `overlap` veces su paso con la siguiente para que no se vea a saltos.
export const wipeOnScroll = {
  offset: ['start end', 'end start'] as ['start end', 'end start'],
  start: 0.2,
  end: 0.5,
  overlap: 1.6,
};
