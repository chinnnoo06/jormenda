// El texto de `BleedPhoto` baja más despacio que la foto: con `ScrollVar`, --p va de 0 a 1 mientras la sección cruza la pantalla.
export const BLEED_PARALLAX = 'translateY(calc(-20% + 40% * var(--p, 0)))';
