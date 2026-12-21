export const TABLE_CELL_PADDING = 'px-4 lg:px-6';

export const TABLE_ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' } as const;

export type TTableAlign = keyof typeof TABLE_ALIGN;
