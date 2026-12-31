/** Bloques de las páginas interiores. */
export const H2 = 'text-[28px]/[1.14] font-semibold tracking-[-0.02em] text-balance md:text-[52px]/[1.08]';

export const LEAD = 'text-[18px]/[1.4] font-medium text-secondary md:text-[22px]/[1.4]';

export const GAP = 'mt-24 md:mt-50';

export const PILL = 'flex h-14 items-center justify-center gap-2.5 rounded-full px-2.5 text-center text-[min(17px,5vw)]/[1.1] font-semibold transition-colors duration-300 md:h-16.5 md:text-[19px]/[1.1]';

/** Ancho del contenido: el mismo margen a los lados en todas las secciones. */
export const LANDING_SHELL = 'mx-auto w-[calc(100%-30px)] md:w-[calc(100%-160px)] min-[1640px]:w-[1580px]';

/** Retícula de 4 columnas en el celular y 12 desde md. */
export const LANDING_COLS = 'grid grid-cols-4 gap-3.75 md:grid-cols-12 md:gap-10';

export const GRADIENT_LINE =
  'animate-landing-gradient bg-[linear-gradient(90deg,var(--color-brand)_0%,color-mix(in_oklab,var(--color-brand)_45%,transparent)_20%,color-mix(in_oklab,var(--color-brand)_45%,transparent)_30%,var(--color-brand)_50%,color-mix(in_oklab,var(--color-brand)_45%,transparent)_70%,color-mix(in_oklab,var(--color-brand)_45%,transparent)_80%,var(--color-brand)_100%)] bg-size-[200%_100%]';

/** Para usar junto con GRADIENT_LINE: el degradado pinta el texto. */
export const GRADIENT_TEXT = 'bg-clip-text text-transparent [-webkit-text-fill-color:transparent]';

