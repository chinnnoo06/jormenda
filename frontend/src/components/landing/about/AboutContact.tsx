import { HiOutlineChatBubbleLeftRight, HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { SocialLinks } from '@/components/landing/ui/buttons/SocialLinks';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_WHATSAPP } from '@/utils/data/contact';

const ROW = 'flex items-center gap-4 text-base lg:text-lg';

const ICON = 'flex size-12 shrink-0 items-center justify-center rounded-3xl bg-brand/10 text-brand lg:size-14';

const LINK = 'font-medium transition-colors duration-300 hover:text-brand';

// Dónde estamos y cómo escribirnos, con las redes. El formulario y los demás datos están en /contacto.
export const AboutContact = () => (
  <section id="contacto" className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <Reveal>
      <div className="flex flex-col gap-12 rounded-3xl bg-card p-6 lg:flex-row lg:items-end lg:justify-between lg:p-12">
        <div className="flex min-w-0 flex-col gap-4 lg:w-5/12">
          <SectionTitle>Estamos en Guadalajara</SectionTitle>
          <p className="text-base text-secondary lg:text-lg">Escríbenos si tienes dudas de la ley, de tu caso o de cómo empezar. Te contesta una persona.</p>
          <SocialLinks />
        </div>
        <ul className="flex min-w-0 flex-col gap-4 lg:w-5/12">
          <li className={ROW}>
            <span aria-hidden="true" className={ICON}>
              <HiOutlineChatBubbleLeftRight className="size-5 lg:size-5.5" />
            </span>
            <a href={CONTACT_WHATSAPP.url} target="_blank" rel="noopener noreferrer" className={LINK}>
              WhatsApp {CONTACT_WHATSAPP.display}
            </a>
          </li>
          <li className={ROW}>
            <span aria-hidden="true" className={ICON}>
              <HiOutlineEnvelope className="size-5 lg:size-5.5" />
            </span>
            <a href={CONTACT_EMAIL.href} className={`${LINK} break-all`}>
              {CONTACT_EMAIL.address}
            </a>
          </li>
          <li className={ROW}>
            <span aria-hidden="true" className={ICON}>
              <HiOutlineMapPin className="size-5 lg:size-5.5" />
            </span>
            {CONTACT_ADDRESS.display}
          </li>
        </ul>
      </div>
    </Reveal>
  </section>
);
