import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';

// Datos de contacto de Jormenda, en un solo lugar para la landing y los paneles.

const PHONE_NUMBER = '523351390441';

export const CONTACT_PHONE = {
  display: '+52 33 5139 0441',
  number: PHONE_NUMBER,
  href: `tel:+${PHONE_NUMBER}`,
} as const;

export const CONTACT_WHATSAPP = {
  label: 'Escríbenos por WhatsApp',
  display: '33 5139 0441',
  number: PHONE_NUMBER,
  url: `https://wa.me/${PHONE_NUMBER}`,
} as const;

export const CONTACT_EMAIL = {
  address: 'contacto@menda-studio.com',
  href: 'mailto:contacto@menda-studio.com',
} as const;

export const CONTACT_ADDRESS = {
  display: 'Guadalajara, Jal., México',
} as const;

// Las cuentas todavía no existen: por ahora, el enlace a la red social.
export const CONTACT_SOCIAL = {
  instagram: {
    url: 'https://www.instagram.com/',
    label: 'Síguenos en Instagram',
  },
  facebook: {
    url: 'https://www.facebook.com/',
    label: 'Síguenos en Facebook',
  },
  linkedin: {
    url: 'https://www.linkedin.com/',
    label: 'Síguenos en LinkedIn',
  },
} as const;

export const SOCIAL_LINKS = [
  { label: CONTACT_SOCIAL.instagram.label, url: CONTACT_SOCIAL.instagram.url, icon: FaInstagram },
  { label: CONTACT_SOCIAL.facebook.label, url: CONTACT_SOCIAL.facebook.url, icon: FaFacebookF },
  { label: CONTACT_SOCIAL.linkedin.label, url: CONTACT_SOCIAL.linkedin.url, icon: FaLinkedinIn },
  { label: CONTACT_WHATSAPP.label, url: CONTACT_WHATSAPP.url, icon: FaWhatsapp },
];
