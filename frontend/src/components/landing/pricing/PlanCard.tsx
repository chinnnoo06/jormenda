import { LuCheck } from 'react-icons/lu';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { PILL } from '@/components/landing/ui/styles';
import type { TBilling } from '@/types/landing/pricing';
import { cn } from '@/utils/cn';
import { type PLANS, TRIAL_CTA } from '@/utils/data/landing/pricing';
import { PLAN_COPY } from '@/utils/data/landing/pricingPage';
import { charge, monthly, orderQuery, perMonth, pesos } from '@/utils/landing/pricing';

export function PlanCard({ plan: p, billing }: { plan: (typeof PLANS)[number]; billing: TBilling }) {
  const main = p.id === 'empresa';
  const soft = main ? 'text-white/80' : 'text-landing-mute-strong';
  const price = charge(p.priceAt, billing)!;
  return (
    <article data-plan={p.id} className={cn('flex flex-col rounded-landing-card-sm p-26 py-36 md:rounded-landing-card md:p-50', main ? 'bg-landing-ink text-white' : 'bg-white')}>
      <div className="flex min-h-34 items-center justify-between gap-12">
        <h2 className="text-[calc(2.6*var(--landing-rem))]/[1.1] font-semibold md:text-[calc(3.2*var(--landing-rem))]/[1.1]">{p.name}</h2>
        {main && <span className="rounded-full bg-landing-brand px-14 py-8 text-[calc(1.3*var(--landing-rem))]/[1] font-semibold whitespace-nowrap md:text-[calc(1.5*var(--landing-rem))]/[1]">Recomendado</span>}
      </div>
      <p className={cn('mt-8 text-[calc(1.7*var(--landing-rem))]/[1.35] font-medium md:text-[calc(2*var(--landing-rem))]/[1.35]', soft)}>{p.size}</p>
      <div className="mt-30 md:mt-50">
        <p className={cn('min-h-20 text-[calc(1.5*var(--landing-rem))]/[1.3] font-medium md:min-h-24 md:text-[calc(1.7*var(--landing-rem))]/[1.3]', soft, p.id === 'equipo' && 'max-lg:hidden')}>{p.id === 'equipo' ? '' : 'Desde'}</p>
        <p className="flex flex-wrap items-baseline gap-x-10 text-[calc(4.6*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] md:text-[calc(6*var(--landing-rem))]/[1.1]">
          {pesos(perMonth(p.priceAt, billing))}
          <span className="text-[calc(1.7*var(--landing-rem))]/[1.2] font-medium tracking-normal md:text-[calc(2*var(--landing-rem))]/[1.2]">al mes + IVA</span>
        </p>
        <p className={cn('mt-10 text-[calc(1.6*var(--landing-rem))]/[1.4] md:min-h-76 md:text-[calc(1.8*var(--landing-rem))]/[1.4]', soft)}>{billing === 'anual' ? <><s className="mr-8">{pesos(monthly(p.priceAt)!)} al mes</s> Un pago de {pesos(price)} al año.</> : PLAN_COPY[p.id].detail}</p>
      </div>
      <ul className={cn('mt-28 mb-36 flex flex-col gap-14 border-t pt-28 text-[calc(1.6*var(--landing-rem))]/[1.4] font-medium md:mt-40 md:mb-50 md:pt-40 md:text-[calc(1.9*var(--landing-rem))]/[1.4]', main ? 'border-white/20' : 'border-landing-line')}>
        {PLAN_COPY[p.id].points.map((t) => (
          <li key={t} className="flex gap-12"><LuCheck aria-hidden="true" className={cn('mt-2 size-20 shrink-0', main ? 'text-landing-sun' : 'text-landing-brand')} strokeWidth={2.6} />{t}</li>
        ))}
      </ul>
      <SiteLink href={`/empezar${orderQuery({ people: p.priceAt, billing })}`} aria-label={`${TRIAL_CTA} el paquete ${p.name}`} className={cn(PILL, 'mt-auto', main ? 'bg-landing-brand text-white landing-hover:bg-landing-brand-hover' : 'bg-landing-canvas landing-hover:bg-landing-ink landing-hover:text-white')}>
        {TRIAL_CTA}
      </SiteLink>
    </article>
  );
}
