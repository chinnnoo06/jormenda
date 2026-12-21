import type { ComponentType } from 'react';
import { HiOutlineCheck, HiOutlinePlusCircle } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { ActionButton } from '../buttons/ActionButton';
import { Badge } from '../data-display/Badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../shadcn/command';
import { Popover, PopoverContent, PopoverTrigger } from '../shadcn/popover';
import { Separator } from '../shadcn/separator';

export type TDataTableFilterOption = {
  label: string;
  value: string;
  icon?: ComponentType<{ className?: string }>;
};

export type TDataTableFilter = {
  id: string;
  title: string;
  options: TDataTableFilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
  /** Solo se elige una opción (el backend filtra por un solo valor). */
  single?: boolean;
};

type TDataTableFacetedFilterProps = Omit<TDataTableFilter, 'id'>;

export const DataTableFacetedFilter = ({ title, options, value, onChange, single = false }: TDataTableFacetedFilterProps) => {
  const selected = new Set(value);

  const toggle = (option: string) => {
    if (single) return onChange(selected.has(option) ? [] : [option]);
    if (selected.has(option)) selected.delete(option);
    else selected.add(option);
    onChange(Array.from(selected));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <ActionButton variant="outline" className="border-dashed">
          <HiOutlinePlusCircle aria-hidden />
          {title}
          {selected.size > 0 && (
            <>
              <Separator orientation="vertical" className="h-4" />
              <Badge tone="muted" className="lg:hidden">
                {selected.size}
              </Badge>
              <div className="hidden gap-2 lg:flex">
                {selected.size > 2 ? (
                  <Badge tone="muted">{selected.size} elegidos</Badge>
                ) : (
                  options
                    .filter((option) => selected.has(option.value))
                    .map((option) => (
                      <Badge tone="muted" key={option.value}>
                        {option.label}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </ActionButton>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-0" align="start">
        <Command>
          <CommandInput placeholder={title} />
          <CommandList>
            <CommandEmpty>Sin resultados.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selected.has(option.value);
                return (
                  <CommandItem key={option.value} onSelect={() => toggle(option.value)}>
                    <span
                      className={cn(
                        'grid size-4 shrink-0 place-items-center border shadow-xs transition-colors duration-300 lg:size-5',
                        single ? 'rounded-full' : 'rounded-sm',
                        isSelected ? 'border-brand bg-brand' : 'border-line bg-card',
                      )}
                    >
                      <HiOutlineCheck aria-hidden strokeWidth={2.5} className={cn('size-3 text-on-brand lg:size-3.5', !isSelected && 'invisible')} />
                    </span>
                    {option.icon && <option.icon className="text-secondary" />}
                    <span>{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {selected.size > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem onSelect={() => onChange([])} className="justify-center font-medium">
                    Quitar filtro
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
