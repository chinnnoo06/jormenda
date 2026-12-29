import { LuCalendarCheck } from 'react-icons/lu';
import { Button } from '@/components/landing/ui/Button';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';
import { whatsappHref } from '@/utils/landing/whatsapp';

const LINK = 'font-semibold whitespace-nowrap underline underline-offset-4 landing-hover:text-landing-brand';

// `/asesoria/gracias`
export function AdviceSentPage() {
  return (
    <section className="landing-shell mt-50 md:mt-90">
      <div className={cn('mx-auto flex max-w-900 flex-col items-center text-center', TABLET)}>
        <span aria-hidden="true" className="flex size-64 items-center justify-center rounded-full bg-landing-badge text-landing-brand md:size-84"><LuCalendarCheck aria-hidden="true" className="size-[46%]" strokeWidth={1.8} /></span>
        <h1 className="mt-26 text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.03] font-semibold tracking-[-0.025em] text-balance md:mt-36 md:text-[calc(7.2*var(--landing-rem))]/[1]">Gracias, revisamos tu caso</h1>
        <p className="mt-18 max-w-620 text-[calc(1.8*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-26 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">Te respondemos por correo o por teléfono. Mientras tanto, puedes ver la demo o empezar tu prueba.</p>
        <div className="mt-34 flex flex-wrap justify-center gap-12 md:mt-46"><Button variant="primary" size="medium">{TRIAL_CTA}</Button><Button href="/demo/video" size="medium">Ver la demo</Button></div>
        <p className="mt-44 rounded-landing-card-sm bg-landing-warn-bg px-22 py-16 text-[calc(1.5*var(--landing-rem))]/[1.45] md:text-[calc(1.7*var(--landing-rem))]/[1.45]"><strong className="font-semibold">Vista previa: tu solicitud no se envió.</strong> Para hablar con nosotros hoy, usa <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={LINK}>WhatsApp</a>.</p>
      </div>
    </section>
  );
}
