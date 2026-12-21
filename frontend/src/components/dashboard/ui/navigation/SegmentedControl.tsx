import { cn } from '@/utils/cn';
import { FOCUS_RING } from '../styles';

type TSegmentedOption<T extends string> = { value: T; label: string; count?: number };

type TSegmentedControlProps<T extends string> = {
  value: T;
  options: TSegmentedOption<T>[];
  onChange: (value: T) => void;
  label: string;
};

export const SegmentedControl = <T extends string>({ value, options, onChange, label }: TSegmentedControlProps<T>) => (
  <div role="tablist" aria-label={label} className="inline-flex max-w-full items-center overflow-x-auto rounded-xl bg-surface p-2">
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(option.value)}
          className={cn(
            'inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 text-xs font-medium whitespace-nowrap transition-colors duration-300 lg:h-9 lg:text-sm',
            FOCUS_RING,
            selected ? 'bg-card text-main ring-1 ring-line' : 'text-secondary hover:text-main',
          )}
        >
          {option.label}
          {option.count !== undefined && <span className="cifra text-xs text-secondary lg:text-sm">{option.count}</span>}
        </button>
      );
    })}
  </div>
);
