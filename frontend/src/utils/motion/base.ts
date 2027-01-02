import type { Transition } from 'framer-motion';

export const EASE_BRAND: Transition['ease'] = [0.25, 0.1, 0.25, 1];

// Entra cuando su borde de arriba pasa el 85 % de la pantalla. Con un porcentaje del bloque (amount),
// uno más alto que la pantalla, como el calendario en el celular, casi no entraba.
export const viewportOnce = { once: true, margin: '0px 0px -15% 0px' } as const;
