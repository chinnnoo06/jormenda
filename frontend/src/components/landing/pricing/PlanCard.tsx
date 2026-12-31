import { LuCheck } from 'react-icons/lu';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import type { TBilling } from '@/types/landing/pricing';
import { cn } from '@/utils/cn';
import { type PLANS, TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { PLAN_COPY } from '@/utils/data/landing/pricingPage';
import { charge, monthly, perMonth, pesos } from '@/utils/landing/pricing';

export function PlanCard({ plan: p, billing }: { plan: (typeof PLANS)[number]; billing: TBilling }) {
  const main = p.id === 'empresa';
  const soft = main ? 'text-on-brand/80' : 'text-secondary';
  const price = charge(p.priceAt, billing)!;
  return (
    <article data-plan={p.id} className={cn('flex flex-col rounded-landing-card-sm p-6.5 py-9 md:rounded-landing-card md:p-12.5', main ? 'bg-main text-on-brand' : 'bg-card')}>
      <div className="flex min-h-8.5 items-center justify-between gap-3">
        <h2 className="text-[26px]/[1.1] font-semibold md:text-[32px]/[1.1]">{p.name}</h2>
        {main && <span className="rounded-full bg-brand px-3.5 py-2 text-[13px]/[1] font-semibold whitespace-nowrap md:text-[15px]/[1]">Recomendado</span>}
      </div>
      <p className={cn('mt-2 text-[17px]/[1.35] font-medium md:text-[20px]/[1.35]', soft)}>{p.size}</p>
      <div className="mt-7.5 md:mt-12.5">
        <p className={cn('min-h-5 text-[15px]/[1.3] font-medium md:min-h-6 md:text-[17px]/[1.3]', soft, p.id === 'equipo' && 'max-lg:hidden')}>{p.id === 'equipo' ? '' : 'Desde'}</p>
        <p className="flex flex-wrap items-baseline gap-x-2.5 text-[46px]/[1.1] font-semibold tracking-[-0.02em] md:text-[60px]/[1.1]">
          {pesos(perMonth(p.priceAt, billing))}
          <span className="text-[17px]/[1.2] font-medium tracking-normal md:text-[20px]/[1.2]">al mes + IVA</span>
        </p>
        <p className={cn('mt-2.5 text-[16px]/[1.4] md:min-h-19 md:text-[18px]/[1.4]', soft)}>{billing === 'anual' ? <><s className="mr-2">{pesos(monthly(p.priceAt)!)} al mes</s> Un pago de {pesos(price)} al año.</> : PLAN_COPY[p.id].detail}</p>
      </div>
      <ul className={cn('mt-7 mb-9 flex flex-col gap-3.5 border-t pt-7 text-[16px]/[1.4] font-medium md:mt-10 md:mb-12.5 md:pt-10 md:text-[19px]/[1.4]', main ? 'border-on-brand/20' : 'border-line')}>
        {PLAN_COPY[p.id].points.map((t) => (
          <li key={t} className="flex gap-3"><LuCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={2.6} />{t}</li>
        ))}
      </ul>
      <LinkButton
        href={TRIAL_HREF}
        variant={main ? 'primary' : 'outline'}
        width="full"
        ariaLabel={`${TRIAL_CTA} el paquete ${p.name}`}
        className="mt-auto"
      >
        {TRIAL_CTA}
      </LinkButton>
    </article>
  );
}
