import { Logo } from '@/components/landing/ui/Logo';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import { whatsappHref } from '@/utils/landing/whatsapp';

/** Páginas de un solo paso (confirmaciones, demo, asesoría): el logo y la ayuda, sin menú que distraiga. */
export function SimpleHeader() {
  return (
    <>
      <div aria-hidden="true" className="h-8 landing-gradient-line" />
      <header className="landing-shell flex h-76 items-center justify-between md:h-110 md:max-[1199px]:h-150">
        <SiteLink href="/" aria-label="Inicio"><Logo className="h-22 w-auto md:h-33 md:max-[1199px]:h-46" /></SiteLink>
        <a href={whatsappHref('Hola, tengo una duda sobre Jormenda.')} target="_blank" rel="noopener noreferrer" className="flex h-44 items-center gap-8 text-[calc(1.5*var(--landing-rem))] font-medium transition-colors landing-hover:text-landing-brand md:text-[calc(1.7*var(--landing-rem))] md:max-[1199px]:text-[calc(2.4*var(--landing-rem))]"><WhatsappIcon className="size-20 md:max-[1199px]:size-28" />¿Dudas?</a>
      </header>
    </>
  );
}
