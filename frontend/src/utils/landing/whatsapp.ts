/** Sin número: lo pone el equipo de Jormenda (docs/landing.md). */
const WHATSAPP = 'https://wa.me/';

/** Enlace de WhatsApp, con el mensaje ya escrito si se pasa `text`. */
export const whatsappHref = (text?: string) => (text ? `${WHATSAPP}?text=${encodeURIComponent(text)}` : WHATSAPP);
