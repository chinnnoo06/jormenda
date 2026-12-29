import { useState } from 'react';
import { MobileDrill } from '@/components/landing/layout/MobileDrill';
import { MobileLevel } from '@/components/landing/layout/MobileLevel';
import { Button } from '@/components/landing/ui/Button';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TMegaKey } from '@/types/landing/navigation';
import { NAV_ITEMS, NAV_LINKS } from '@/utils/data/landing/navigation';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';

export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState<TMegaKey | null>(null);
  const row = 'border-b border-landing-ink/8 last:border-b-0';
  const flat = 'flex items-center gap-5 py-15 text-[calc(1.7*var(--landing-rem))]/[1.52] font-semibold';
  return (
    <div
      id="mobile-menu"
      onClick={(e) => (e.target as Element).closest('a') && onNavigate()}
      className="fixed inset-0 z-11 grid grid-rows-[minmax(0,1fr)_auto] bg-landing-canvas px-20 pt-104 pb-20 lg:hidden"
    >
      <nav aria-label="Navegación móvil" className="overflow-y-auto overscroll-contain">
        <ul className="pb-16">
          {NAV_ITEMS.map(({ key, label }) => (
            <li key={key} className={row}>
              <MobileDrill id={key} open={open === key} onToggle={() => setOpen(open === key ? null : key)}>
                {label}
              </MobileDrill>
              {open === key && (
                <div className="animate-landing-level pb-16 pl-12">
                  <MobileLevel id={key} />
                </div>
              )}
            </li>
          ))}
          {[...NAV_LINKS, { title: 'Nosotros', href: '/nosotros' }, { title: 'Preguntas frecuentes', href: '/preguntas' }, { title: 'Contacto', href: '/contacto' }].map((l) => (
            <li key={l.href} className={row}>
              <SiteLink href={l.href} className={flat}>{l.title}</SiteLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="py-12">
        <Button className="w-full" target="_blank">{TRIAL_CTA}</Button>
        <SiteLink href="/iniciar-sesion" className="mt-8 flex min-h-44 items-center justify-center text-[calc(1.6*var(--landing-rem))]/[1.2] font-semibold">Iniciar sesión</SiteLink>
      </div>
    </div>
  );
}
