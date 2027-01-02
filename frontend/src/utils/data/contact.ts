import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';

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

export const CONTACT_HOURS = {
  display: 'Lunes a viernes, de 9:00 a 18:00 h',
} as const;

// Las cuentas todavía no existen: por ahora, el enlace al sitio de cada red.
export const CONTACT_SOCIAL = {
  instagram: {
    url: 'https://www.instagram.com/',
    label: 'Jormenda en Instagram',
  },
  tiktok: {
    url: 'https://www.tiktok.com/',
    label: 'Jormenda en TikTok',
  },
  facebook: {
    url: 'https://www.facebook.com/',
    label: 'Jormenda en Facebook',
  },
} as const;

export const SOCIAL_LINKS = [
  { label: CONTACT_SOCIAL.instagram.label, url: CONTACT_SOCIAL.instagram.url, icon: FaInstagram },
  { label: CONTACT_SOCIAL.tiktok.label, url: CONTACT_SOCIAL.tiktok.url, icon: FaTiktok },
  { label: CONTACT_SOCIAL.facebook.label, url: CONTACT_SOCIAL.facebook.url, icon: FaFacebookF },
];
