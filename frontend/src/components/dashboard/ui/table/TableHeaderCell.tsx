import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';
import { TABLE_ALIGN, TABLE_CELL_PADDING, type TTableAlign } from './styles';

type TTableHeaderCellProps = ComponentProps<'th'> & {
  align?: TTableAlign;
};

export const TableHeaderCell = ({ align = 'left', className, ...props }: TTableHeaderCellProps) => (
  <th className={cn('py-2 align-middle font-medium whitespace-nowrap text-secondary', TABLE_CELL_PADDING, TABLE_ALIGN[align], className)} {...props} />
);
