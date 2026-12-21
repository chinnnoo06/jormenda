import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

// El borde y las esquinas los pone quien la contiene (Card con flush o DataTable).
export const Table = ({ className, ...props }: ComponentProps<'table'>) => (
  <div className="relative w-full overflow-x-auto">
    <table className={cn('cifra w-full caption-bottom text-xs text-main lg:text-sm', className)} {...props} />
  </div>
);
