// Acabado compartido por Input, Select y Textarea. Con el foco (también al hacer clic), borde `brand` y un halo suave; con error, en `warning`.
export const INPUT_BASE =
  'w-full min-w-0 rounded-xl border border-line bg-card px-4 text-xs text-main shadow-xs outline-none transition-[color,border-color,box-shadow] duration-300 placeholder:text-secondary hover:border-secondary focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-60 read-only:opacity-60 aria-invalid:border-warning aria-invalid:hover:border-warning aria-invalid:focus:border-warning aria-invalid:focus:ring-warning/15 lg:text-sm';

export const INPUT_HEIGHT = 'h-8 lg:h-9';
