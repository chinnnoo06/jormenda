import { useState } from 'react';
import { BillingToggle } from '@/components/landing/pricing/BillingToggle';
import { CustomPlan } from '@/components/landing/pricing/CustomPlan';
import { PlanCard } from '@/components/landing/pricing/PlanCard';
import { PricingCalculator } from '@/components/landing/pricing/PricingCalculator';
import { TABLET } from '@/components/landing/ui/styles';
import type { TBilling } from '@/types/landing/pricing';
import { PLANS } from '@/utils/data/landing/pricing';

/** Paquetes y calculadora: comparten la forma de pago elegida. */
export function Pricing() {
  const [billing, setBilling] = useState<TBilling>('anual');
  return (
    <>
      <section id="paquetes" aria-label="Paquetes" className="landing-shell mt-40 md:mt-60">
        <div className={TABLET}>
          <BillingToggle value={billing} onChange={setBilling} className="mb-30 md:mx-auto md:mb-50" />
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-24">
            {PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} billing={billing} />)}
          </div>
          <CustomPlan />
        </div>
      </section>
      <PricingCalculator billing={billing} setBilling={setBilling} />
    </>
  );
}
