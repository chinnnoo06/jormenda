import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

const CONTROL = 'mt-8 block h-56 w-full rounded-[calc(1.2*var(--landing-rem))] border border-landing-line bg-landing-canvas px-18 text-[calc(1.6*var(--landing-rem))] font-normal transition-colors focus:border-landing-brand focus:outline-none aria-invalid:border-landing-brand md:h-64 md:text-[calc(1.8*var(--landing-rem))]';

type FieldProps = { name: string; label: string; error?: string; hint?: string; options?: string[]; choose?: boolean; wide?: boolean } & ComponentProps<'input'>;

export function Field({ name, label, error, hint, options, choose, wide, ...rest }: FieldProps) {
  const note = error ?? hint;
  const a11y = { id: name, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': note ? `${name}-nota` : undefined, className: CONTROL };
  return (
    <div className={cn('min-w-0', wide && 'md:col-span-2')}>
      <label htmlFor={name} className="text-[calc(1.5*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.7*var(--landing-rem))]">{label}</label>
      {options ? <select {...a11y} defaultValue={rest.defaultValue}>{choose && <option value="">Elige una opción</option>}{options.map((o) => <option key={o}>{o}</option>)}</select> : <input {...a11y} {...rest} />}
      {note && <p id={`${name}-nota`} className={cn('mt-6 text-[calc(1.4*var(--landing-rem))]/[1.35] md:text-[calc(1.5*var(--landing-rem))]/[1.35]', error ? 'font-medium text-landing-brand' : 'text-landing-mute-strong')}>{note}</p>}
    </div>
  );
}
