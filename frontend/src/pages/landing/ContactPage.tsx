import { ContactForm } from '@/components/landing/contact/ContactForm';
import { ContactInfo } from '@/components/landing/contact/ContactInfo';
import { ContactShortcuts } from '@/components/landing/contact/ContactShortcuts';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { CONTACT_FAQ } from '@/utils/data/landing/contact';

// `/contacto`
export const ContactPage = () => (
  <>
    <CenterHero
      eyebrow="Contacto"
      title="Cuéntanos de"
      highlight="tu equipo"
      text="Con el tamaño de tu empresa y tu giro te decimos qué te toca, desde cuándo y cómo empezar. Llenas el formulario y se abre WhatsApp con tu mensaje listo."
    >
      <div id="formulario" className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 rounded-3xl bg-card p-6 lg:w-7/12 lg:p-12">
          <ContactForm />
        </div>
        <div className="min-w-0 lg:w-5/12">
          <ContactInfo />
        </div>
      </div>
    </CenterHero>
    <ContactShortcuts />
    <Faq title="Antes de escribirnos" description="Quién contesta, cuándo y a quién acudir si ya usas Jormenda." items={CONTACT_FAQ} />
    <CtaBreaker />
  </>
);
