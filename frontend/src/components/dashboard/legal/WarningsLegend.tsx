import { cn } from '@/utils/cn';
import { WARNINGS_LEGEND } from '@/utils/data/dashboard/warningTexts';

// Leyenda fija que acompaña a todo aviso.
export const WarningsLegend = ({ className = '' }: { className?: string }) => (
  <p className={cn('text-xs text-secondary lg:text-sm', className)}>{WARNINGS_LEGEND}</p>
);
