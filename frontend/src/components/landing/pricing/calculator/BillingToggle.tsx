import { useId } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import type { TBillingCycle } from '@/schemas/company/service-period/service-period.schemas';
import { cn } from '@/utils/cn';

type TBillingToggleProps = {
  value: TBillingCycle;
  registration: UseFormRegisterReturn<'billingCycle'>;
  annualNote?: string;
};

const OPTIONS: { value: TBillingCycle; label: string }[] = [
  { value: 'annual', label: 'Anual' },
  { value: 'monthly', label: 'Mensual' },
];

// Anual o mensual, con radios nativos (del formulario de la calculadora), en una pastilla blanca sobre la caja roja.
// Grupo con `role="radiogroup"` en vez de `fieldset`: la `legend` no respeta el `gap` del contenedor.
export const BillingToggle = ({ value, registration, annualNote }: TBillingToggleProps) => {
  const labelId = useId();

  return (
    <div role="radiogroup" aria-labelledby={labelId} className="flex w-fit gap-2 rounded-3xl bg-card p-2">
      <p id={labelId} className="sr-only">Forma de pago</p>
      {OPTIONS.map((option) => (
        <label
          key={option.value}
          className={cn(
            'flex h-10 cursor-pointer items-center gap-2 rounded-3xl px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand lg:h-12 lg:text-base',
            value === option.value ? 'bg-main text-on-brand' : 'text-main hover:text-brand',
          )}
        >
          <input type="radio" value={option.value} {...registration} className="sr-only" />
          {option.label}
          {option.value === 'annual' && annualNote && (
            <span className={cn('flex h-6 items-center rounded-3xl px-2 text-xs lg:text-sm', value === 'annual' ? 'bg-brand text-on-brand' : 'bg-brand/15 text-brand')}>{annualNote}</span>
          )}
        </label>
      ))}
    </div>
  );
};
