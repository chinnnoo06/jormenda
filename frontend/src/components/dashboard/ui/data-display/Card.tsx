import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { SectionDescription } from '../typography/SectionDescription';
import { SectionTitle } from '../typography/SectionTitle';

type TCardProps = {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  /** Sin padding interior: para tablas y listas que llegan al borde. */
  flush?: boolean;
  className?: string;
};

// Mismo padding que PANEL_PADDING, repartido por lado porque el contenido puede ir sin padding (flush).
const PADDING_X = 'px-4 lg:px-6';
const PADDING_TOP = 'pt-4 lg:pt-6';
const PADDING_BOTTOM = 'pb-4 lg:pb-6';

export const Card = ({ title, description, action, footer, children, flush = false, className = '' }: TCardProps) => {
  const hasHeader = Boolean(title || action);

  return (
    <section className={cn('flex flex-col overflow-hidden rounded-xl border border-line bg-card text-main', className)}>
      <div className={cn('flex flex-col gap-4', (hasHeader || !flush) && PADDING_TOP, !flush && PADDING_BOTTOM)}>
        {hasHeader && (
          <header className={cn('flex flex-wrap items-start justify-between gap-x-4 gap-y-2', PADDING_X)}>
            <div className="flex min-w-0 flex-col gap-1">
              {title && <SectionTitle as="h2" size="card">{title}</SectionTitle>}
              {description && <SectionDescription><p>{description}</p></SectionDescription>}
            </div>
            {action}
          </header>
        )}
        <div className={flush ? undefined : PADDING_X}>{children}</div>
      </div>
      {footer && <footer className={cn('border-t border-line py-4 text-xs text-secondary lg:text-sm', PADDING_X)}>{footer}</footer>}
    </section>
  );
};
