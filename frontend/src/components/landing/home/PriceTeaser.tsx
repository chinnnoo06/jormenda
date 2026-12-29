import { Button } from '@/components/landing/ui/Button';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { cn } from '@/utils/cn';
import { BASE, PLAN_CARDS, PLAN_NAMES, TRIAL } from '@/utils/data/landing/pricing';
import { charge, perMonth, pesos } from '@/utils/landing/pricing';

/** Los tres paquetes de un vistazo; el detalle y la calculadora viven en /precios. */
export function PriceTeaser() {
  return (
    <section id="precios" className="landing-shell mt-96 md:mt-200">
      <div className="mb-34 flex flex-col gap-24 md:mb-60 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[calc(3.4*var(--landing-rem))]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.2*var(--landing-rem))]/[1]">Desde {pesos(perMonth(BASE.upTo, 'anual'))} al mes</h2>
          <p className="mt-14 max-w-760 text-[calc(1.8*var(--landing-rem))]/[1.35] font-medium text-landing-mute-strong md:mt-24 md:text-[calc(2.4*var(--landing-rem))]/[1.33]">Con pago anual: pagas 10 meses y usas 12. Pruébalo {TRIAL.days} días gratis, sin tarjeta.</p>
        </div>
        <Button href="/precios" className="self-start md:self-end">Calcular mi precio</Button>
      </div>
      <div className="grid gap-12 md:grid-cols-3 md:gap-24">
        {PLAN_CARDS.map((p, i) => (
          <SiteLink key={p.id} href="/precios" className={cn('group flex items-end justify-between gap-16 overflow-hidden rounded-landing-card-sm p-24 transition-transform duration-500 ease-landing-tab landing-hover:-translate-y-8 md:h-400 md:flex-col md:items-stretch md:rounded-landing-card md:p-44', ['bg-white', 'bg-landing-ink text-white', 'bg-landing-badge'][i])}>
            <span aria-hidden="true" className="flex h-70 items-end gap-5 max-md:order-last md:h-110 md:gap-10">
              {Array.from({ length: 6 }, (_, b) => <span key={b} style={{ height: `${30 + b * 14}%` }} className={cn('w-10 rounded-full transition-[height] duration-500 md:w-20', b < p.bars ? 'bg-landing-brand' : i === 1 ? 'bg-white/15' : 'bg-landing-ink/8')} />)}
            </span>
            <span>
              <span className="block text-[calc(2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.8*var(--landing-rem))]/[1.2]">{PLAN_NAMES[p.id]}</span>
              <span className={cn('block text-[calc(1.5*var(--landing-rem))]/[1.35] md:mt-4 md:text-[calc(1.9*var(--landing-rem))]/[1.35]', i === 1 ? 'text-white/80' : 'text-landing-mute-strong')}>{p.size}</span>
              <span className="mt-10 block text-[calc(3.4*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] md:mt-20 md:text-[calc(5.6*var(--landing-rem))]/[1.1]">{i > 0 && <span className="mr-8 text-[calc(1.5*var(--landing-rem))] font-medium tracking-normal md:text-[calc(1.9*var(--landing-rem))]">desde</span>}{pesos(perMonth(p.from, 'anual'))}</span>
              <span className={cn('block text-[calc(1.4*var(--landing-rem))]/[1.3] md:text-[calc(1.7*var(--landing-rem))]/[1.3]', i === 1 ? 'text-white/80' : 'text-landing-mute-strong')}>al mes + IVA, un pago de {pesos(charge(p.from, 'anual')!)} al año</span>
            </span>
          </SiteLink>
        ))}
      </div>
    </section>
  );
}
