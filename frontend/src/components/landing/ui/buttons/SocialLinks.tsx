import { cn } from '@/utils/cn';
import { SOCIAL_LINKS } from '@/utils/data/contact';
import { BUTTON_BASE, BUTTON_VARIANT } from './styles';

type TSocialLinksProps = { className?: string };

// Las redes de Jormenda (footer, contacto y nosotros): un cuadro del alto de los botones `md` por red.
export const SocialLinks = ({ className }: TSocialLinksProps) => (
  <ul className={cn('flex gap-2', className)}>
    {SOCIAL_LINKS.map(({ label, url, icon: Icon }) => (
      <li key={url}>
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className={cn(BUTTON_BASE, BUTTON_VARIANT.outline, 'size-8 lg:size-9')}>
          <Icon aria-hidden className="size-4 lg:size-4.5" />
        </a>
      </li>
    ))}
  </ul>
);
