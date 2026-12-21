import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';
import { TABLE_ALIGN, TABLE_CELL_PADDING, type TTableAlign } from './styles';

type TTableCellProps = ComponentProps<'td'> & {
  align?: TTableAlign;
  /** Deja que el texto baje de renglón (notas, avisos). */
  wrap?: boolean;
};

export const TableCell = ({ align = 'left', wrap = false, className, ...props }: TTableCellProps) => (
  <td className={cn('py-4 align-middle', wrap ? 'whitespace-normal' : 'whitespace-nowrap', TABLE_CELL_PADDING, TABLE_ALIGN[align], className)} {...props} />
);
