import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TPageContentProps = {
  children: ReactNode;
  className?: string;
};

// Cuerpo de cada página del panel: el encabezado y el cuerpo los separa el gap-6 de DashboardShell; el ancho y los márgenes también.
export const PageContent = ({ children, className = '' }: TPageContentProps) => (
  <div id="content" className={cn('flex flex-col gap-4', className)}>
    {children}
  </div>
);
