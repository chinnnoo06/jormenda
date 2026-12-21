import { FOCUS_RING } from '../../styles';

// Renglón de la barra lateral (enlace, grupo y tarjeta de la empresa). Peso normal; font-medium solo el activo.
export const SIDEBAR_ITEM = `flex h-8 w-full cursor-pointer items-center gap-2 rounded-xl px-2 text-left text-xs text-main transition-colors duration-300 hover:bg-surface lg:h-9 lg:text-sm [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 lg:[&_svg:not([class*=size-])]:size-4.5 ${FOCUS_RING}`;

export const SIDEBAR_ITEM_ACTIVE = 'bg-surface font-medium';

// Plegada: un cuadrado centrado del mismo alto, solo con el icono.
export const SIDEBAR_ITEM_COLLAPSED = 'mx-auto size-8 justify-center px-0 lg:size-9';
