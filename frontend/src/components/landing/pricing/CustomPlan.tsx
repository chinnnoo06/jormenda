import { LuCheck } from 'react-icons/lu';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { PILL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { MAX_LISTED } from '@/utils/data/landing/pricing';
import { CUSTOM_POINTS } from '@/utils/data/landing/pricingPage';

/** Franja para empresas que pasan del último tramo. */
export function CustomPlan() {
  return (
    <div className="mt-16 grid items-center gap-26 rounded-landing-card-sm bg-landing-badge p-26 py-36 md:rounded-landing-card md:p-50 lg:mt-24 lg:grid-cols-[5fr_5fr_auto] lg:gap-50">
      <div><h2 className="text-[calc(2.6*var(--landing-rem))]/[1.1] font-semibold md:text-[calc(3.2*var(--landing-rem))]/[1.1]">Más de {MAX_LISTED} personas</h2><p className="mt-8 text-[calc(1.7*var(--landing-rem))]/[1.35] text-landing-mute-strong md:text-[calc(1.9*var(--landing-rem))]/[1.35]">Armamos el precio contigo, según tus centros de trabajo.</p></div>
      <ul className="flex flex-col gap-12 text-[calc(1.6*var(--landing-rem))]/[1.4] font-medium md:text-[calc(1.9*var(--landing-rem))]/[1.4]">{CUSTOM_POINTS.map((t) => <li key={t} className="flex gap-12"><LuCheck aria-hidden="true" className="mt-2 size-20 shrink-0 text-landing-brand" strokeWidth={2.6} />{t}</li>)}</ul>
      <SiteLink href="/asesoria?motivo=cotizacion" className={cn(PILL, 'bg-landing-ink px-34 text-white landing-hover:bg-landing-brand')}>Pedir cotización</SiteLink>
    </div>
  );
}
