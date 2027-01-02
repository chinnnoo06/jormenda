import { Link } from 'react-router';
import { FOOTER_COLUMNS } from '@/utils/data/landing/navigation';
import { FOOTER_LINK, FOOTER_LIST, FOOTER_TITLE } from './styles';

// Un fragmento: cada columna es una celda de la cuadrícula del footer.
export const FooterNav = () => (
  <>
    {FOOTER_COLUMNS.map((column) => (
      <nav key={column.title} aria-label={column.title} className="flex min-w-0 flex-col gap-4">
        <p className={FOOTER_TITLE}>{column.title}</p>
        <ul className={FOOTER_LIST}>
          {column.links.map((link) => (
            <li key={link.href} className="flex">
              <Link to={link.href} className={FOOTER_LINK}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    ))}
  </>
);
