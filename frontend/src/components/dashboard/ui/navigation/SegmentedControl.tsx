import type { IconType } from 'react-icons';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '../styles';

type TSegmentedOption<T extends string> = { value: T; label: string; icon: IconType; count?: number };

type TSegmentedControlProps<T extends string> = {
  value: T;
  options: TSegmentedOption<T>[];
  onChange: (value: T) => void;
  label: string;
  fullWidth?: boolean;
  /** `sm`: dentro de una tarjeta (p. ej. cambiar la vista de una gráfica); un escalón abajo en texto, alto e icono. */
  size?: 'md' | 'sm';
};

const SIZE = {
  md: { container: 'p-2', button: 'h-8 gap-2 px-4 text-xs lg:h-9 lg:text-sm', icon: 'size-4 lg:size-4.5', count: 'text-xs lg:text-sm' },
  sm: { container: 'p-1', button: 'h-6 gap-1 px-2 text-[10px] lg:h-8 lg:text-xs', icon: 'size-4', count: 'text-[10px] lg:text-xs' },
} as const;

export const SegmentedControl = <T extends string>({ value, options, onChange, label, fullWidth = false, size = 'md' }: TSegmentedControlProps<T>) => (
  <div
    role="tablist"
    aria-label={label}
    className={cn(
      'rounded-xl bg-surface',
      SIZE[size].container,
      fullWidth ? 'grid w-full auto-cols-fr grid-flow-col' : 'inline-flex w-fit max-w-full items-center scrollbar-thin overflow-x-auto',
    )}
  >
    {options.map(({ value: optionValue, label: optionLabel, icon: Icon, count }) => {
      const selected = optionValue === value;
      return (
        <button
          key={optionValue}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(optionValue)}
          className={cn(
            'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl font-medium whitespace-nowrap transition-colors duration-300',
            SIZE[size].button,
            FOCUS_RING,
            selected ? 'bg-card text-main ring-1 ring-line' : 'text-secondary hover:text-main',
          )}
        >
          <Icon className={SIZE[size].icon} aria-hidden />
          {optionLabel}
          {count !== undefined && <span className={cn('tabular-nums text-secondary', SIZE[size].count)}>{count}</span>}
        </button>
      );
    })}
  </div>
);
