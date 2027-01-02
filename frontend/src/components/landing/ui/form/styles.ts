// Acabado compartido por Input, Select y Textarea. Con el foco (también al hacer clic), borde `brand` y un halo suave; con error, en `warning`: el mismo del dashboard, con el texto y las medidas de la landing. Con `rounded-xl`, excepción al `rounded-3xl` de la landing: con `rounded-3xl` se veía como píldora.
export const INPUT_BASE =
  'w-full min-w-0 rounded-xl border border-line bg-card px-6 text-sm text-main shadow-xs outline-none transition-[color,border-color,box-shadow] duration-300 placeholder:text-secondary hover:border-secondary focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-60 read-only:opacity-60 aria-invalid:border-warning aria-invalid:hover:border-warning aria-invalid:focus:border-warning aria-invalid:focus:ring-warning/15 lg:text-base';

// El alto de los botones `lg`, para que un campo y su botón midan lo mismo.
export const INPUT_HEIGHT = 'h-12 lg:h-14';
