import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/utils/cn';
import { INPUT_BASE, INPUT_HEIGHT } from './styles';

export type TInputProps = ComponentPropsWithRef<'input'>;

export const Input = ({ className, ...props }: TInputProps) => (
  <input {...props} className={cn(INPUT_BASE, INPUT_HEIGHT, className)} />
);
