// Pasos que se encienden con el scroll: el recorrido va de que la sección toca el borde de arriba a que su final toca el de
// abajo, y se reparte en tramos iguales, uno por paso.
export const timelineOnScroll = {
  offset: ['start start', 'end end'] as ['start start', 'end end'],
};

export const activeStep = (progress: number, steps: number) => Math.min(steps - 1, Math.floor(progress * steps));
