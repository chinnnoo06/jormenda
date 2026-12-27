import { useState, type ElementType } from 'react';
import { cn } from '@/utils/cn';

type TOption = { value: string; title: string; detail?: string; icon?: ElementType };

type TOptionCardsProps = {
  legend: string;
  name: string;
  options: TOption[];
  defaultValue?: string;
  columns?: 2 | 3;
  onValueChange?: (value: string) => void;
};

const COLUMNS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' } as const;

export const OptionCards = ({ legend, name, options, defaultValue, columns = 2, onValueChange }: TOptionCardsProps) => {
  const [value, setValue] = useState(defaultValue ?? options[0]?.value);

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-xs leading-none font-medium text-main lg:text-sm">{legend}</legend>
      <div className={cn('grid gap-2', COLUMNS[columns])}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                'relative flex cursor-pointer items-start gap-2 rounded-xl border p-4 shadow-xs transition-colors duration-300 has-focus-visible:ring-[1px] has-focus-visible:ring-secondary/50',
                selected ? 'border-brand bg-brand/5' : 'border-line bg-card hover:bg-surface',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => {
                  setValue(option.value);
                  onValueChange?.(option.value);
                }}
                className="sr-only"
              />
              {option.icon && <option.icon className={cn('size-4 shrink-0 lg:size-4.5', selected ? 'text-brand' : 'text-secondary')} aria-hidden />}
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-xs leading-none font-medium text-main lg:text-sm">{option.title}</span>
                {option.detail && <span className="text-xs text-secondary lg:text-sm">{option.detail}</span>}
              </span>
              <span className={cn('grid size-4 shrink-0 place-items-center rounded-full border bg-card lg:size-5', selected ? 'border-brand' : 'border-line')}>
                {selected && <span className="size-2 rounded-full bg-brand" />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
