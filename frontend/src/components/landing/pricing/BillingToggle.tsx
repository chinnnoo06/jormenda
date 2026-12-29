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
      <div className="flex rounded-full bg-white p-6 text-[calc(1.6*var(--landing-rem))]/[1.1] font-semibold text-landing-ink max-[399px]:text-[calc(1.4*var(--landing-rem))]/[1.1] md:text-[calc(1.8*var(--landing-rem))]/[1.1]">
        {(['anual', 'mensual'] as const).map((b) => (
          <label key={b} className={cn('flex h-50 cursor-pointer items-center gap-8 rounded-full px-20 max-[399px]:gap-6 max-[399px]:px-10 whitespace-nowrap transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-landing-ink md:h-58 md:px-28', value === b ? 'bg-landing-ink text-white' : 'landing-hover:text-landing-brand')}>
            <input type="radio" name={name} value={b} checked={value === b} onChange={() => onChange(b)} className="sr-only" />
            {b === 'mensual' ? 'Mensual' : 'Anual'}
            {b === 'anual' && <span className="rounded-full bg-landing-badge px-10 py-6 text-[calc(1.2*var(--landing-rem))]/[1] max-[399px]:px-6 max-[399px]:text-[calc(1.1*var(--landing-rem))]/[1] text-landing-badge-ink md:text-[calc(1.4*var(--landing-rem))]/[1]">{founder ? `${percent(FOUNDER.discount)} menos` : FREE_MONTHS}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
