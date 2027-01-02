import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_WHATSAPP } from '@/utils/data/contact';
import { FOOTER_LINK, FOOTER_LIST, FOOTER_TITLE } from './styles';

const [EMAIL_USER, EMAIL_DOMAIN] = CONTACT_EMAIL.address.split('@');

// Si el correo no cabe, baja de renglón después de la @ y no a media palabra.
export const FooterContact = () => (
  <div className="flex min-w-0 flex-col gap-4">
    <p className={FOOTER_TITLE}>Contacto</p>
    <ul className={FOOTER_LIST}>
      <li className="flex">
        <a href={CONTACT_WHATSAPP.url} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK}>WhatsApp {CONTACT_WHATSAPP.display}</a>
      </li>
      <li className="flex">
        <a href={CONTACT_EMAIL.href} className={FOOTER_LINK}>
          {EMAIL_USER}@<wbr />
          <span className="whitespace-nowrap">{EMAIL_DOMAIN}</span>
        </a>
      </li>
      <li className="text-sm text-secondary lg:text-base">{CONTACT_ADDRESS.display}</li>
    </ul>
  </div>
);
