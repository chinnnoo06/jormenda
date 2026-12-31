import { Link } from 'react-router';
import { H2, LANDING_SHELL, PILL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { FOUNDER } from '@/utils/data/landing/pricing';
import { FOUNDER_EXAMPLE, FOUNDER_NOTE, FOUNDER_PERKS } from '@/utils/data/landing/pricingPage';
import { charge, pesos } from '@/utils/landing/pricing';

export function Founders() {
  const rows = [
    ['Anual', charge(FOUNDER_EXAMPLE, 'anual')!, charge(FOUNDER_EXAMPLE, 'anual', true)!, 'al año'],
    ['Mensual', charge(FOUNDER_EXAMPLE, 'mensual')!, charge(FOUNDER_EXAMPLE, 'mensual', true)!, 'al mes'],
  ] as const;
  return (
    <section id="fundadores" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <div className={cn('rounded-landing-card-sm bg-main p-6 py-11 text-on-brand md:rounded-landing-card md:p-17.5')}>
        <p className="text-[15px]/[1.35] font-semibold text-brand md:text-[19px]/[1.35]">Primeras {FOUNDER.spots} empresas, contratando antes del {FOUNDER.until}</p>
        <h2 className={cn(H2, 'mt-3 max-w-200')}>Precio de fundador</h2>
        <ul className="mt-8.5 grid gap-x-10 gap-y-6.5 md:mt-15 md:grid-cols-2 lg:grid-cols-4">
          {FOUNDER_PERKS.map(({ title, text }) => (
            <li key={title} className="border-t border-on-brand/25 pt-4.5">
              <h3 className="text-[20px]/[1.2] font-semibold md:text-[23px]/[1.2]">{title}</h3>
              <p className="mt-2.5 text-[16px]/[1.45] text-on-brand/80 md:text-[18px]/[1.45]">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid items-end gap-7.5 md:mt-17.5 lg:grid-cols-[1fr_auto] lg:gap-17.5">
          <table className="w-full max-w-225 text-left text-[15px]/[1.3] md:text-[19px]/[1.3]">
            <caption className="pb-3.5 text-left text-on-brand/80">Ejemplo con {FOUNDER_EXAMPLE} personas, más IVA</caption>
            <thead><tr className="border-b border-on-brand/25 text-on-brand/80"><th scope="col" className="py-3 font-medium">Pago</th><th scope="col" className="py-3 font-medium">Precio normal</th><th scope="col" className="py-3 font-medium">Fundador</th></tr></thead>
            <tbody>
              {rows.map(([name, normal, founder, unit]) => (
                <tr key={name} className="border-b border-on-brand/15"><th scope="row" className="py-3.5 font-semibold">{name}</th><td className="py-3.5 tabular-nums">{pesos(normal)} <span className="text-on-brand/80 max-md:block">{unit}</span></td><td className="py-3.5 font-semibold text-brand tabular-nums">{pesos(founder)} <span className="font-normal text-on-brand/80 max-md:block">{unit}</span></td></tr>
              ))}
            </tbody>
          </table>
          <Link to={`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, quiero ser de los fundadores de Jormenda.')}`} target="_blank" rel="noopener noreferrer" className={cn(PILL, 'bg-brand px-8.5 text-on-brand hover:bg-brand-hover')}>Quiero ser fundador</Link>
        </div>
        <p className="mt-6.5 text-[14px]/[1.5] text-on-brand/80 md:text-[16px]">{FOUNDER_NOTE}</p>
      </div>
    </section>
  );
}
