import type { ComponentPropsWithRef } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { INPUT_BASE, INPUT_HEIGHT } from './styles';

type TSelectProps = ComponentPropsWithRef<'select'>;

export const Select = ({ className, children, ...props }: TSelectProps) => (
  <div className="relative">
    <select
      {...props}
      className={cn(INPUT_BASE, INPUT_HEIGHT, 'cursor-pointer appearance-none pr-12 read-only:opacity-100 has-[option[value=""]:checked]:text-secondary [&>option]:bg-card [&>option]:text-main', className)}
    >
      {children}
    </select>
    <HiOutlineChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-secondary lg:size-4.5" />
  </div>
);
