import type { IconType } from 'react-icons';
import { FOCUS_RING } from '../../ui/styles';

type TRoleTabsProps<T extends string> = {
  value: T;
  options: { value: T; label: string; icon: IconType }[];
  onChange: (value: T) => void;
};

export const RoleTabs = <T extends string>({ value, options, onChange }: TRoleTabsProps<T>) => (
  <div role="tablist" aria-label="Tipo de cuenta" className="grid grid-cols-2 rounded-xl bg-surface p-2">
    {options.map(({ value: optionValue, label, icon: Icon }) => {
      const selected = optionValue === value;
      return (
        <button
          key={optionValue}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(optionValue)}
          className={`flex h-8 cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-medium transition-colors duration-300 lg:h-9 lg:text-sm ${FOCUS_RING} ${selected ? 'bg-card text-main ring-1 ring-line' : 'text-secondary hover:text-main'}`}
        >
          <Icon className="size-4 lg:size-4.5" aria-hidden />
          {label}
        </button>
      );
    })}
  </div>
);
