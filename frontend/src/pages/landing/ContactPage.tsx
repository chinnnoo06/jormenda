import { Link } from 'react-router';
import { LuCheck } from 'react-icons/lu';
import { ContactForm } from '@/components/landing/forms/ContactForm';
import { Photo } from '@/components/landing/ui/Photo';
import { LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import { CONTACT_POINTS } from '@/utils/data/landing/contact';
import { QUOTE_HREF } from '@/utils/data/landing/pricing';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { cn } from '@/utils/cn';

// `/contacto`
export function ContactPage() {
  return (
    <section className={cn(LANDING_SHELL, 'mt-30 grid items-start gap-11 md:mt-45 md:grid-cols-2 md:gap-25')}>
      <div>
        <p className="mb-3.5 text-[14px]/[1.21] text-brand uppercase">Contacto</p>
        <h1 className="text-[length:min(46px,12vw)]/none font-semibold tracking-[-0.02em] md:text-[72px]/[0.98]">Cuéntanos de tu equipo</h1>
        <p className={`${LEAD} mt-4.5 max-w-140 md:mt-6.5`}>Con el tamaño de tu empresa y tu giro podemos decirte qué te toca, desde cuándo y cómo empezar.</p>
        <ul className="mt-7 flex flex-col gap-3.5 text-[17px]/[1.4] font-medium md:text-[20px]/[1.4]">
          {CONTACT_POINTS.map((t) => (
            <li key={t} className="flex gap-3.5"><span aria-hidden="true" className="flex size-6.5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><LuCheck aria-hidden="true" className="size-3.5" strokeWidth={3} /></span>{t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3 text-[17px] font-semibold md:mt-10">
          <a href={CONTACT_WHATSAPP.url} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center gap-2.5 rounded-full bg-success px-7 text-on-brand transition-opacity hover:opacity-90"><WhatsappIcon className="size-5.5" />WhatsApp</a>
        </div>
        <div className="relative mt-11 h-80 overflow-hidden rounded-landing-card max-md:hidden"><Photo name="celular-hombre" alt="Hombre con camisa polo usando su celular" sizes="46vw" /></div>
      </div>
      <div>
        <ContactForm />
        <p className="mt-7.5 text-[16px]/[1.45] md:text-[18px]/[1.45]">¿Buscas una cotización? <Link to={QUOTE_HREF} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-brand">Escríbenos por WhatsApp</Link></p>
      </div>
    </section>
  );
}
