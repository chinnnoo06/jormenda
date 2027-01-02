/** La foto sigue al puntero con un poco de retraso; el giro responde más rápido. */
export const FOLLOW_SPRING = { stiffness: 60, damping: 16 };

export const TILT_SPRING = { stiffness: 80, damping: 14 };

/** Giro máximo de la foto (grados) y cuánto gira por cada píxel que se mueve el puntero. */
export const TILT_MAX = 20;
export const TILT_PER_PX = 1.5;

export const PHOTO_SHOW = { duration: 1.2, ease: [0.16, 1, 0.3, 1] } as const;
export const PHOTO_HIDE = { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const;
export const PHOTO_HIDDEN_SCALE = 0.3;
