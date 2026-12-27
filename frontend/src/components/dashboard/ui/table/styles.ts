export const TABLE_CELL_PADDING = 'px-4 lg:px-6';

export const TABLE_ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' } as const;

export type TTableAlign = keyof typeof TABLE_ALIGN;

// Tarjetas (debajo de sm): una tarjeta separada por fila, con encabezado (lo principal y su estado), cuerpo (los
// datos, uno por renglón) y pie (las acciones), divididos con una línea.
export const CARD_LIST = 'tabular-nums flex flex-col gap-4 text-xs text-main lg:text-sm';
export const CARD_ITEM = 'flex flex-col rounded-xl border border-line bg-card';
export const CARD_HEADER = 'flex items-start justify-between gap-2 p-4';
// Lo principal de la tarjeta: lo que en la tabla se corta con «…» (truncate) aquí baja de renglón y se lee completo.
export const CARD_TITLE = 'flex min-w-0 flex-col gap-1 [&_.truncate]:whitespace-normal';
export const CARD_BODY = 'flex flex-col gap-2 border-t border-line p-4';
export const CARD_FOOTER = 'flex flex-wrap justify-end gap-2 border-t border-line p-4';
// El valor va a la derecha de su etiqueta: la raíz de la celda se alinea a la derecha (también si es una columna flex).
export const CARD_VALUE = 'min-w-0 text-right [&>.flex]:justify-end [&>.flex-col]:items-end';
// A todo lo ancho el valor va debajo de su etiqueta, alineado a la izquierda.
export const CARD_VALUE_FULL = 'min-w-0 [&>.justify-end]:justify-start [&>.text-right]:text-left';
