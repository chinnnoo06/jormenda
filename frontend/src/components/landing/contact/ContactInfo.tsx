import { HiOutlineChatBubbleLeftRight, HiOutlineClock, HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { SocialLinks } from '@/components/landing/ui/buttons/SocialLinks';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_HOURS, CONTACT_WHATSAPP } from '@/utils/data/contact';

const ROW = 'flex items-center gap-4 text-sm lg:text-base';

const ICON = 'flex size-10 shrink-0 items-center justify-center rounded-3xl bg-brand/10 text-brand lg:size-12';

const LINK = 'font-medium transition-colors duration-300 hover:text-brand';

// Los demás caminos para escribirnos, junto al formulario: WhatsApp, correo, dónde estamos, cuándo contestamos y las redes.
export const ContactInfo = () => (
  <div className="flex h-full flex-col justify-between gap-12 rounded-3xl bg-main p-6 text-on-brand lg:p-12">
    <div className="flex flex-col gap-4">
      <SectionTitle size="card" tone="light" as="h2">
        También nos encuentras aquí
      </SectionTitle>
      <p className="text-sm text-on-brand/80 lg:text-base">Te contesta una persona, por el mismo medio en el que escribiste.</p>
    </div>
    <ul className="flex flex-col gap-4">
      <li className={ROW}>
        <span aria-hidden="true" className={ICON}>
          <HiOutlineChatBubbleLeftRight className="size-4.5 lg:size-5" />
        </span>
        <a href={CONTACT_WHATSAPP.url} target="_blank" rel="noopener noreferrer" className={LINK}>
          WhatsApp {CONTACT_WHATSAPP.display}
        </a>
      </li>
      <li className={ROW}>
        <span aria-hidden="true" className={ICON}>
          <HiOutlineEnvelope className="size-4.5 lg:size-5" />
        </span>
        <a href={CONTACT_EMAIL.href} className={`${LINK} break-all`}>
          {CONTACT_EMAIL.address}
        </a>
      </li>
      <li className={ROW}>
        <span aria-hidden="true" className={ICON}>
          <HiOutlineClock className="size-4.5 lg:size-5" />
        </span>
        {CONTACT_HOURS.display}
      </li>
      <li className={ROW}>
        <span aria-hidden="true" className={ICON}>
          <HiOutlineMapPin className="size-4.5 lg:size-5" />
        </span>
        {CONTACT_ADDRESS.display}
      </li>
    </ul>
    <SocialLinks />
  </div>
);
