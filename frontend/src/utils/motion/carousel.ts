export const CAROUSEL_EASE = 'cubic-bezier(0.25, 0.1, 0.25, 1)';

// Duración del deslizamiento según la distancia: `perPx` ms por píxel, entre `min` y `max`.
export const CAROUSEL_SLIDE_MS = { min: 180, max: 450, perPx: 0.9 };

// Píxeles que hay que arrastrar para que cuente como arrastre (y no como clic).
export const CAROUSEL_DRAG_THRESHOLD = 8;

// Velocidad al soltar (px/ms) desde la que se pasa a la tarjeta siguiente aunque no se haya llegado a la mitad.
export const CAROUSEL_FLICK_SPEED = 0.35;
