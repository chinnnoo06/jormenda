import { LuCheck } from 'react-icons/lu';
import { ContactForm } from '@/components/landing/forms/ContactForm';
import { Photo } from '@/components/landing/ui/Photo';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { LEAD } from '@/components/landing/ui/styles';
import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import { CONTACT_POINTS } from '@/utils/data/landing/contact';
import { whatsappHref } from '@/utils/landing/whatsapp';

// `/contacto`
export function ContactPage() {
  return (
    <section className="landing-shell mt-120 grid items-start gap-44 md:mt-180 md:grid-cols-2 md:gap-100">
      <div>
        <p className="mb-14 text-[calc(1.4*var(--landing-rem))]/[1.21] text-landing-brand uppercase">Contacto</p>
        <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/none font-semibold tracking-[-0.02em] md:text-[calc(7.2*var(--landing-rem))]/[0.98]">Cuéntanos de tu equipo</h1>
        <p className={`${LEAD} mt-18 max-w-560 md:mt-26`}>Con el tamaño de tu empresa y tu giro podemos decirte qué te toca, desde cuándo y cómo empezar.</p>
        <ul className="mt-28 flex flex-col gap-14 text-[calc(1.7*var(--landing-rem))]/[1.4] font-medium md:text-[calc(2*var(--landing-rem))]/[1.4]">
          {CONTACT_POINTS.map((t) => (
            <li key={t} className="flex gap-14"><span aria-hidden="true" className="flex size-26 shrink-0 items-center justify-center rounded-full bg-landing-tint text-landing-brand"><LuCheck aria-hidden="true" className="size-14" strokeWidth={3} /></span>{t}</li>
          ))}
        </ul>
        <div className="mt-32 flex flex-wrap gap-12 text-[calc(1.7*var(--landing-rem))] font-semibold md:mt-40">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex h-56 items-center gap-10 rounded-full bg-landing-ok px-28 text-white transition-opacity landing-hover:opacity-90"><WhatsappIcon className="size-22" />WhatsApp</a>
        </div>
        <div className="relative mt-44 h-320 overflow-hidden rounded-landing-card max-md:hidden"><Photo name="celular-hombre" alt="Hombre con camisa polo usando su celular" sizes="46vw" /></div>
      </div>
      <div>
        <ContactForm />
        <p className="mt-30 text-[calc(1.6*var(--landing-rem))]/[1.45] md:text-[calc(1.8*var(--landing-rem))]/[1.45]">¿Buscas una cotización? <SiteLink href="/asesoria?motivo=cotizacion" className="font-semibold underline underline-offset-4 landing-hover:text-landing-brand">Pide tu asesoría</SiteLink></p>
      </div>
    </section>
  );
}
