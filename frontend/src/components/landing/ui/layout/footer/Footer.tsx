import { Link } from 'react-router';
import { Folder } from '@/components/landing/illustrations/Folder';
import { Logo } from '@/components/ui/Logo';
import { FOOTER_COLUMNS } from '@/utils/data/landing/navigation';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { cn } from '@/utils/cn';
import { LANDING_COLS, LANDING_SHELL } from '@/components/landing/ui/styles';

export function Footer() {
  return (
    <footer id="site-footer" className={'mt-24 pb-8 md:mt-55 md:pb-10'}>
      <div className={LANDING_SHELL}>
        <Link to="/" aria-label="Inicio" className="flex h-[23.3px] w-fit items-start md:h-10.25">
          <Logo version="color" className="h-4.5 md:h-8.25" />
        </Link>
        <div className={cn(LANDING_COLS, 'mt-10 gap-y-0 md:mt-20')}>
          <nav aria-label="Navegación del pie de página" className="col-span-4 grid grid-cols-2 gap-x-4 gap-y-13 md:col-span-8 md:grid-cols-5 md:gap-7.5">
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.title} className="flex flex-col gap-6 md:gap-8">
                <h3 className="text-[14px]/[1.2] font-bold tracking-[-0.02em] md:text-[19px]/[1.2]">{c.title}</h3>
                <ul className="flex flex-col gap-3">
                  {c.links.map(([l, href]) => (
                    <li key={l} className="text-[12px]/[1.1] md:text-[16px]/[1.5]">
                      <Link to={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="block w-fit transition-colors duration-300 hover:text-brand">{l}</Link>
                    </li>
                  ))}
                  {c.title === 'Jormenda' && [['WhatsApp', CONTACT_WHATSAPP.url]].map(([l, href]) => (
                    <li key={l} className="text-[12px]/[1.1] md:text-[16px]/[1.5]">
                      <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="block w-fit whitespace-nowrap transition-colors duration-300 hover:text-brand">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="col-span-4 flex justify-end max-md:mt-17.5">
            <div className="relative w-full max-md:aspect-square md:-mt-23.75 md:mr-1.25 md:w-93.75">
              <Folder className="absolute inset-0 m-auto text-[11.5px] md:text-[16px]" />
            </div>
          </div>
        </div>
        <div className="mt-15 flex flex-col gap-4 border-t border-line pt-8 text-[13px]/[1.45] text-secondary md:mt-25 md:flex-row md:justify-between md:gap-20 md:text-[15px]/[1.45]">
          <p className="shrink-0">© 2026 Jormenda. Hecho en México.</p>
          <p className="max-w-195 md:text-right">Jormenda ayuda a documentar la jornada. La información legal de este sitio es general y no sustituye la asesoría de un abogado.</p>
        </div>
      </div>
    </footer>
  );
}
