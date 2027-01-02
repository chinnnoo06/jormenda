import type { ReactNode } from 'react';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';

type TSectionHeaderProps = {
  title: string;
  highlight?: string;
  text?: ReactNode;
  layout?: 'left' | 'split' | 'center';
  className?: string;
};

const TEXT = 'text-secondary text-balance [&_strong]:font-medium [&_strong]:text-main';
const FEATURED = 'max-w-3xl text-xl font-medium lg:text-2xl';

// El encabezado de una sección, en las tres formas del inicio, para darle ritmo a la página:
// `left` (título y su descripción debajo), `split` (título a la izquierda y la descripción destacada a la derecha, como `Bento`)
// y `center` (todo centrado, como `Attendance`). La descripción puede llevar `strong` para lo importante.
export const SectionHeader = ({ title, highlight, text, layout = 'left', className }: TSectionHeaderProps) => {
  if (layout === 'split') {
    return (
      <div className={cn('flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-24', className)}>
        <SectionTitle highlight={highlight} className="max-w-4xl min-w-0">{title}</SectionTitle>
        {text && <p className={cn(TEXT, FEATURED, 'min-w-0 lg:text-end')}>{text}</p>}
      </div>
    );
  }

  if (layout === 'center') {
    return (
      <div className={cn('mx-auto flex flex-col items-center gap-4 text-center', className)}>
        <SectionTitle highlight={highlight} align="center" className="max-w-4xl">{title}</SectionTitle>
        {text && <p className={cn(TEXT, FEATURED, 'max-w-4xl')}>{text}</p>}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <SectionTitle highlight={highlight} className="max-w-5xl">{title}</SectionTitle>
      {text && <p className={cn(TEXT, 'max-w-3xl text-base lg:text-lg')}>{text}</p>}
    </div>
  );
};
