import { Link } from 'react-router';
import { LEGAL_LINKS } from '@/utils/data/landing/navigation';
import { FOOTER_LINK } from './styles';

export const FooterBottomBar = () => {
  const year = new Date().getFullYear();

  return (
    <div className="flex flex-col gap-4 border-t border-line pt-8 lg:flex-row lg:justify-between">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-secondary sm:justify-start lg:text-base">
        <p>© {year} Jormenda. Hecho en México.</p>
        {LEGAL_LINKS.map((link) => (
          <Link key={link.href} to={link.href} className={FOOTER_LINK}>{link.label}</Link>
        ))}
      </div>
      <p className="max-w-2xl text-center text-sm text-secondary sm:text-start lg:text-end lg:text-base">
        Jormenda ayuda a documentar la jornada. La información legal de este sitio es general y no sustituye la asesoría de un abogado.
      </p>
    </div>
  );
};
