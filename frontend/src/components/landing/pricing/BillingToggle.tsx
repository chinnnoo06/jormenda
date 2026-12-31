import { useId } from 'react';
import type { TBilling } from '@/types/landing/pricing';
import { cn } from '@/utils/cn';
import { FOUNDER } from '@/utils/data/landing/pricing';
import { FREE_MONTHS, percent } from '@/utils/landing/pricing';

/** Selector Anual / Mensual. Con precio de fundador no hay meses gratis, así que cambia la etiqueta. */
export function BillingToggle({ value, onChange, founder, className }: { value: TBilling; onChange: (b: TBilling) => void; founder?: boolean; className?: string }) {
  const name = useId();
  return (
    <fieldset className={cn('w-fit max-w-full', className)}>
      <legend className="sr-only">Forma de pago</legend>
      <div className="flex rounded-full bg-card p-1.5 text-[16px]/[1.1] font-semibold text-main max-[399px]:text-[14px]/[1.1] md:text-[18px]/[1.1]">
        {(['anual', 'mensual'] as const).map((b) => (
          <label key={b} className={cn('flex h-12.5 cursor-pointer items-center gap-2 rounded-full px-5 max-[399px]:gap-1.5 max-[399px]:px-2.5 whitespace-nowrap transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-main md:h-14.5 md:px-7', value === b ? 'bg-main text-on-brand' : 'hover:text-brand')}>
            <input type="radio" name={name} value={b} checked={value === b} onChange={() => onChange(b)} className="sr-only" />
            {b === 'mensual' ? 'Mensual' : 'Anual'}
            {b === 'anual' && <span className="rounded-full bg-brand/15 px-2.5 py-1.5 text-[12px]/[1] max-[399px]:px-1.5 max-[399px]:text-[11px]/[1] text-brand md:text-[14px]/[1]">{founder ? `${percent(FOUNDER.discount)} menos` : FREE_MONTHS}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
