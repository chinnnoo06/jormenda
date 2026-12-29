import { Folder } from '@/components/landing/art/Folder';
import { Logo } from '@/components/landing/ui/Logo';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { FOOTER_COLUMNS } from '@/utils/data/landing/navigation';
import { whatsappHref } from '@/utils/landing/whatsapp';

export function Footer() {
  return (
    <footer id="site-footer" className={'mt-96 pb-32 md:mt-220 md:pb-40'}>
      <div className="landing-shell">
        <SiteLink href="/" aria-label="Inicio" className="flex h-[calc(2.33*var(--landing-rem))] w-fit items-start md:h-41">
          <Logo className="h-18 w-auto md:h-33" />
        </SiteLink>
        <div className="mt-40 landing-cols gap-y-0 md:mt-80">
          <nav aria-label="Navegación del pie de página" className="col-span-4 grid grid-cols-2 gap-x-16 gap-y-52 md:col-span-8 md:grid-cols-5 md:gap-30">
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.title} className="flex flex-col gap-24 md:gap-32">
                <h3 className="text-[calc(1.4*var(--landing-rem))]/[1.2] font-bold tracking-[-0.02em] md:text-[calc(1.9*var(--landing-rem))]/[1.2]">{c.title}</h3>
                <ul className="flex flex-col gap-12">
                  {c.links.map(([l, href]) => (
                    <li key={l} className="text-[calc(1.2*var(--landing-rem))]/[1.1] md:text-[calc(1.6*var(--landing-rem))]/[1.5]">
                      <SiteLink href={href} className="block w-fit transition-colors duration-300 landing-hover:text-landing-brand">{l}</SiteLink>
                    </li>
                  ))}
                  {c.title === 'Jormenda' && [['WhatsApp', whatsappHref()]].map(([l, href]) => (
                    <li key={l} className="text-[calc(1.2*var(--landing-rem))]/[1.1] md:text-[calc(1.6*var(--landing-rem))]/[1.5]">
                      <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="block w-fit whitespace-nowrap transition-colors duration-300 landing-hover:text-landing-brand">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="col-span-4 flex justify-end max-md:mt-70">
            <div className="relative w-full max-md:aspect-square md:-mt-95 md:mr-5 md:w-375">
              <Folder className="absolute inset-0 m-auto text-[calc(1.15*var(--landing-rem))] md:text-[calc(1.6*var(--landing-rem))]" />
            </div>
          </div>
        </div>
        <div className="mt-60 flex flex-col gap-16 border-t border-landing-line pt-32 text-[calc(1.3*var(--landing-rem))]/[1.45] text-landing-mute-strong md:mt-100 md:flex-row md:justify-between md:gap-80 md:text-[calc(1.5*var(--landing-rem))]/[1.45]">
          <p className="shrink-0">© 2026 Jormenda. Hecho en México.</p>
          <p className="max-w-780 md:text-right">Jormenda ayuda a documentar la jornada. La información legal de este sitio es general y no sustituye la asesoría de un abogado.</p>
        </div>
      </div>
    </footer>
  );
}
