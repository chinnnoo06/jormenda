import { Link } from 'react-router';
import { LuCheck } from 'react-icons/lu';
import { PILL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { MAX_LISTED, QUOTE_HREF } from '@/utils/data/landing/pricing';
import { CUSTOM_POINTS } from '@/utils/data/landing/pricingPage';

/** Franja para empresas que pasan del último tramo. */
export function CustomPlan() {
  return (
    <div className="mt-4 grid items-center gap-6.5 rounded-landing-card-sm bg-brand/15 p-6.5 py-9 md:rounded-landing-card md:p-12.5 lg:mt-6 lg:grid-cols-[5fr_5fr_auto] lg:gap-12.5">
      <div><h2 className="text-[26px]/[1.1] font-semibold md:text-[32px]/[1.1]">Más de {MAX_LISTED} personas</h2><p className="mt-2 text-[17px]/[1.35] text-secondary md:text-[19px]/[1.35]">Armamos el precio contigo, según tus centros de trabajo.</p></div>
      <ul className="flex flex-col gap-3 text-[16px]/[1.4] font-medium md:text-[19px]/[1.4]">{CUSTOM_POINTS.map((t) => <li key={t} className="flex gap-3"><LuCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={2.6} />{t}</li>)}</ul>
      <Link to={QUOTE_HREF} target="_blank" rel="noopener noreferrer" className={cn(PILL, 'bg-main px-8.5 text-on-brand hover:bg-brand')}>Pedir cotización</Link>
    </div>
  );
}
