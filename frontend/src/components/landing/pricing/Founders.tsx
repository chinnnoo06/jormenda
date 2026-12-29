import { SiteLink } from '@/components/landing/ui/SiteLink';
import { H2, PILL, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { FOUNDER } from '@/utils/data/landing/pricing';
import { FOUNDER_EXAMPLE, FOUNDER_NOTE, FOUNDER_PERKS } from '@/utils/data/landing/pricingPage';
import { charge, orderQuery, pesos } from '@/utils/landing/pricing';

export function Founders() {
  const rows = [
    ['Anual', charge(FOUNDER_EXAMPLE, 'anual')!, charge(FOUNDER_EXAMPLE, 'anual', true)!, 'al año'],
    ['Mensual', charge(FOUNDER_EXAMPLE, 'mensual')!, charge(FOUNDER_EXAMPLE, 'mensual', true)!, 'al mes'],
  ] as const;
  return (
    <section id="fundadores" className="landing-shell mt-96 md:mt-200">
      <div className={cn('rounded-landing-card-sm bg-landing-ink p-24 py-44 text-white md:rounded-landing-card md:p-70', TABLET)}>
        <p className="text-[calc(1.5*var(--landing-rem))]/[1.35] font-semibold text-landing-sun md:text-[calc(1.9*var(--landing-rem))]/[1.35]">Primeras {FOUNDER.spots} empresas, contratando antes del {FOUNDER.until}</p>
        <h2 className={cn(H2, 'mt-12 max-w-800')}>Precio de fundador</h2>
        <ul className="mt-34 grid gap-x-40 gap-y-26 md:mt-60 md:grid-cols-2 lg:grid-cols-4">
          {FOUNDER_PERKS.map(({ title, text }) => (
            <li key={title} className="border-t border-white/25 pt-18">
              <h3 className="text-[calc(2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.3*var(--landing-rem))]/[1.2]">{title}</h3>
              <p className="mt-10 text-[calc(1.6*var(--landing-rem))]/[1.45] text-white/80 md:text-[calc(1.8*var(--landing-rem))]/[1.45]">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-40 grid items-end gap-30 md:mt-70 lg:grid-cols-[1fr_auto] lg:gap-70">
          <table className="w-full max-w-900 text-left text-[calc(1.5*var(--landing-rem))]/[1.3] md:text-[calc(1.9*var(--landing-rem))]/[1.3]">
            <caption className="pb-14 text-left text-white/80">Ejemplo con {FOUNDER_EXAMPLE} personas, más IVA</caption>
            <thead><tr className="border-b border-white/25 text-white/80"><th scope="col" className="py-12 font-medium">Pago</th><th scope="col" className="py-12 font-medium">Precio normal</th><th scope="col" className="py-12 font-medium">Fundador</th></tr></thead>
            <tbody>
              {rows.map(([name, normal, founder, unit]) => (
                <tr key={name} className="border-b border-white/15"><th scope="row" className="py-14 font-semibold">{name}</th><td className="py-14 tabular-nums">{pesos(normal)} <span className="text-white/80 max-md:block">{unit}</span></td><td className="py-14 font-semibold text-landing-sun tabular-nums">{pesos(founder)} <span className="font-normal text-white/80 max-md:block">{unit}</span></td></tr>
              ))}
            </tbody>
          </table>
          <SiteLink href={`/empezar${orderQuery({ founder: true })}`} className={cn(PILL, 'bg-landing-brand px-34 text-white landing-hover:bg-landing-brand-hover')}>Quiero ser fundador</SiteLink>
        </div>
        <p className="mt-26 text-[calc(1.4*var(--landing-rem))]/[1.5] text-white/80 md:text-[calc(1.6*var(--landing-rem))]">{FOUNDER_NOTE}</p>
      </div>
    </section>
  );
}
