import { Link } from 'react-router';
import { useState } from 'react';
import { MobileDrill } from '@/components/landing/ui/layout/header/mobile/MobileDrill';
import { MobileLevel } from '@/components/landing/ui/layout/header/mobile/MobileLevel';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import type { TMegaKey } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';
import { NAV_ITEMS, NAV_LINKS } from '@/utils/data/landing/navigation';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

type TMobileNavProps = {
  menuVisible: boolean;
  closeMenu: () => void;
};

// Debajo de lg: un panel que entra por la derecha, abajo del header (el header y su botón siguen a la vista).
export const MobileNav = ({ menuVisible, closeMenu }: TMobileNavProps) => {
  const [open, setOpen] = useState<TMegaKey | null>(null);

  return (
    <div
      id="mobile-nav"
      inert={!menuVisible}
      aria-hidden={!menuVisible}
      data-open={menuVisible || undefined}
      className={cn('fixed inset-x-0 top-22 bottom-0 z-20 lg:hidden', !menuVisible && 'pointer-events-none')}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar menú"
        onClick={closeMenu}
        className={cn('absolute inset-0 bg-main/50 transition-opacity duration-300', menuVisible ? 'opacity-100' : 'opacity-0')}
      />

      <aside
        aria-label="Menú"
        onClick={(e) => (e.target as Element).closest('a') && closeMenu()}
        className={cn(
          'absolute inset-y-0 right-0 flex w-4/5 max-w-sm flex-col border-l border-line bg-page transition-transform duration-300',
          menuVisible ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <nav aria-label="Navegación" className="flex-1 overflow-y-auto overscroll-contain px-4">
          <ul>
            {NAV_ITEMS.map(({ key, label }) => (
              <li key={key} className="border-b border-line">
                <MobileDrill open={open === key} onToggle={() => setOpen(open === key ? null : key)}>
                  {label}
                </MobileDrill>
                {open === key && (
                  <div className="animate-landing-level pb-4 pl-2">
                    <MobileLevel id={key} />
                  </div>
                )}
              </li>
            ))}
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line last:border-b-0">
                <Link to={link.href} className="flex items-center rounded-xl py-4 text-sm font-medium outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand">
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line p-4">
          <LinkButton href={TRIAL_HREF} variant="dark" size="md" width="full">{TRIAL_CTA}</LinkButton>
        </div>
      </aside>
    </div>
  );
};
