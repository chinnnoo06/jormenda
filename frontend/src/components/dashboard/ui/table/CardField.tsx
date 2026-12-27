import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { CARD_VALUE, CARD_VALUE_FULL } from './styles';

type TCardFieldProps = {
  label: string;
  children: ReactNode;
  /** El valor debajo de la etiqueta, a todo lo ancho (textos largos). */
  full?: boolean;
};

// Un dato de la tarjeta de una fila: la etiqueta (el encabezado de su columna) a la izquierda y el valor a la derecha.
export const CardField = ({ label, children, full = false }: TCardFieldProps) => (
  <div className={full ? 'flex flex-col gap-1' : 'flex items-start justify-between gap-4'}>
    <dt className="shrink-0 text-secondary">{label}</dt>
    <dd className={cn(full ? CARD_VALUE_FULL : CARD_VALUE)}>{children}</dd>
  </div>
);
