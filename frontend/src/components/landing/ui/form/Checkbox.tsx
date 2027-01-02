import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

type TCheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  children: ReactNode;
};

export const Checkbox = ({ children, className, ...props }: TCheckboxProps) => {
  const id = useId();

  return (
    <div className={cn('flex items-start gap-2', className)}>
      <span className="relative grid h-5 shrink-0 place-items-center lg:h-6">
        <input
          id={id}
          type="checkbox"
          className="peer size-4 cursor-pointer appearance-none rounded-sm border border-line bg-card shadow-xs outline-none transition-colors duration-300 hover:border-secondary focus-visible:border-secondary checked:border-brand checked:bg-brand checked:hover:border-brand-hover checked:hover:bg-brand-hover checked:focus-visible:border-brand-hover checked:focus-visible:bg-brand-hover aria-invalid:border-warning lg:size-5"
          {...props}
        />
        <HiOutlineCheck className="pointer-events-none absolute size-3 text-on-brand opacity-0 peer-checked:opacity-100 lg:size-3.5" strokeWidth={2.5} aria-hidden />
      </span>
      <label htmlFor={id} className="cursor-pointer text-sm text-main lg:text-base">
        {children}
      </label>
    </div>
  );
};
