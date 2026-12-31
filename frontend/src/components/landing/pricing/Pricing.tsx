import { useState } from 'react';
import { BillingToggle } from '@/components/landing/pricing/BillingToggle';
import { CustomPlan } from '@/components/landing/pricing/CustomPlan';
import { PlanCard } from '@/components/landing/pricing/PlanCard';
import { PricingCalculator } from '@/components/landing/pricing/PricingCalculator';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
import type { TBilling } from '@/types/landing/pricing';
import { PLANS } from '@/utils/data/landing/pricing';
import { cn } from '@/utils/cn';

/** Paquetes y calculadora: comparten la forma de pago elegida. */
export function Pricing() {
  const [billing, setBilling] = useState<TBilling>('anual');
  return (
    <>
      <section id="paquetes" aria-label="Paquetes" className={cn(LANDING_SHELL, 'mt-10 md:mt-15')}>
        <div>
          <BillingToggle value={billing} onChange={setBilling} className="mb-7.5 md:mx-auto md:mb-12.5" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            {PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} billing={billing} />)}
          </div>
          <CustomPlan />
        </div>
      </section>
      <PricingCalculator billing={billing} setBilling={setBilling} />
    </>
  );
}
