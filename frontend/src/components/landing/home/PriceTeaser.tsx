import { Link } from 'react-router';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { cn } from '@/utils/cn';
import { BASE, MONTHS_PAID, PLANS, TRIAL } from '@/utils/data/landing/pricing';
import { charge, perMonth, pesos } from '@/utils/landing/pricing';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

/** Los tres paquetes de un vistazo; el detalle y la calculadora viven en /precios. */
export function PriceTeaser() {
  return (
    <section id="precios" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <div className="mb-8.5 flex flex-col gap-6 md:mb-15 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[34px]/[1.05] font-semibold tracking-[-0.02em] md:text-[72px]/[1]">Desde {pesos(perMonth(BASE.upTo, 'anual'))} al mes</h2>
          <p className="mt-3.5 max-w-190 text-[18px]/[1.35] font-medium text-secondary md:mt-6 md:text-[24px]/[1.33]">Con pago anual: pagas {MONTHS_PAID} meses y usas 12. Pruébalo {TRIAL.days} días gratis, sin tarjeta.</p>
        </div>
        <LinkButton href="/precios" variant="dark" className="self-start md:self-end">Calcular mi precio</LinkButton>
      </div>
      <div className="grid gap-3 md:grid-cols-3 md:gap-6">
        {PLANS.map((p, i) => (
          <Link key={p.id} to="/precios" className={cn('group flex items-end justify-between gap-4 overflow-hidden rounded-landing-card-sm p-6 transition-transform duration-500 ease-landing-tab hover:-translate-y-2 md:h-100 md:flex-col md:items-stretch md:rounded-landing-card md:p-11', ['bg-card', 'bg-main text-on-brand', 'bg-brand/15'][i])}>
            <span aria-hidden="true" className="flex h-17.5 items-end gap-1.25 max-md:order-last md:h-27.5 md:gap-2.5">
              {Array.from({ length: 6 }, (_, b) => <span key={b} style={{ height: `${30 + b * 14}%` }} className={cn('w-2.5 rounded-full transition-[height] duration-500 md:w-5', b < p.bars ? 'bg-brand' : i === 1 ? 'bg-card/15' : 'bg-main/8')} />)}
            </span>
            <span>
              <span className="block text-[20px]/[1.2] font-semibold md:text-[28px]/[1.2]">{p.name}</span>
              <span className={cn('block text-[15px]/[1.35] md:mt-1 md:text-[19px]/[1.35]', i === 1 ? 'text-on-brand/80' : 'text-secondary')}>{p.size}</span>
              <span className="mt-2.5 block text-[34px]/[1.1] font-semibold tracking-[-0.02em] md:mt-5 md:text-[56px]/[1.1]">{i > 0 && <span className="mr-2 text-[15px] font-medium tracking-normal md:text-[19px]">desde</span>}{pesos(perMonth(p.priceAt, 'anual'))}</span>
              <span className={cn('block text-[14px]/[1.3] md:text-[17px]/[1.3]', i === 1 ? 'text-on-brand/80' : 'text-secondary')}>al mes + IVA, un pago de {pesos(charge(p.priceAt, 'anual')!)} al año</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
