import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuCircleHelp, LuCircleUser, LuMail } from 'react-icons/lu';
import { useLocation } from 'react-router';
import { MegaContent } from '@/components/landing/layout/MegaContent';
import { MobileMenu } from '@/components/landing/layout/MobileMenu';
import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { Button } from '@/components/landing/ui/Button';
import { Logo } from '@/components/landing/ui/Logo';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { WhatsappIcon } from '@/components/landing/ui/WhatsappIcon';
import type { TMegaKey } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';
import { NAV_ITEMS, NAV_LINKS } from '@/utils/data/landing/navigation';
import { whatsappHref } from '@/utils/landing/whatsapp';
import { MEGA_CONTENT, MEGA_PANEL } from '@/utils/motion/megaMenu';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';

const CLOSE_MS = 220;

export function Header() {
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<TMegaKey | null>(null);
  const [menu, setMenu] = useState(false);
  const { pathname: path } = useLocation();
  const [last, setLast] = useState(path);
  if (last !== path) {
    setLast(path);
    setMega(null);
    setMenu(false);
  }

  const openMega = (key: TMegaKey) => {
    clearTimeout(timer.current);
    setMega(key);
  };
  const closeMega = () => {
    clearTimeout(timer.current);
    setMega(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMega(null);
        setMenu(false);
    };
    const wide = matchMedia('(min-width: 1024px)');
    const onResize = () => {
      setMega(null);
      setMenu(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menu]);

  const off = mega ? 'text-landing-nav-off landing-hover:text-landing-brand' : 'landing-hover:text-landing-brand';
  const contact = 'landing-hover:text-landing-brand';
  const util =
    'flex items-center gap-[calc(0.6*var(--landing-hu))] text-[calc(1.4*var(--landing-hu))]/[1.2] font-medium transition-colors';

  return (
    <>
      <header
        ref={root}
        id="site-header"
        className={cn(
          'fixed top-0 left-0 z-12 w-full pt-36 pb-24 transition-[padding,background-color,box-shadow] duration-250 md:pt-35 md:pb-0',
          scrolled &&
            'bg-landing-canvas shadow-[0_calc(0.8*var(--landing-rem))_calc(2.4*var(--landing-rem))_rgba(33,26,28,0.08)] md:pt-24 md:pb-20',
          menu && 'bg-transparent shadow-none',
        )}
      >
        <div className="absolute inset-x-0 top-0 z-12 h-6 landing-gradient-line md:h-8" />
        <div className="relative landing-shell">
          <div className="flex items-center justify-between md:items-start">
            <div
              className="relative z-14 flex min-w-0 flex-1 flex-col"
              onMouseEnter={() => clearTimeout(timer.current)}
              onMouseLeave={() => {
                timer.current = setTimeout(() => setMega(null), CLOSE_MS);
              }}
            >
              <div
                className={cn(
                  'relative z-25 ml-[21.7%] flex max-h-36 items-center justify-end gap-[calc(1.6*var(--landing-hu))] pb-8 transition-[max-height,padding,opacity] duration-250 max-lg:hidden',
                  scrolled && 'invisible max-h-0 overflow-hidden pb-0 opacity-0',
                )}
              >
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={cn(util, contact)} onMouseEnter={closeMega}>
                  <WhatsappIcon className="size-[calc(1.6*var(--landing-hu))]" />
                  <span className="text-[calc(1.6*var(--landing-hu))] whitespace-nowrap">WhatsApp</span>
                </a>
                <SiteLink href="/contacto" className={cn(util, contact)} onMouseEnter={closeMega}>
                  <LuMail aria-hidden="true" className="size-[calc(1.6*var(--landing-hu))]" />
                  <span className="text-[calc(1.6*var(--landing-hu))]">Contacto</span>
                </SiteLink>
                <SiteLink href="/preguntas" className={cn(util, contact)} onMouseEnter={closeMega}>
                  <LuCircleHelp aria-hidden="true" className="size-[calc(1.6*var(--landing-hu))]" />
                  <span className="text-[calc(1.6*var(--landing-hu))]">Preguntas</span>
                </SiteLink>
                <SiteLink href="/iniciar-sesion" className={cn(util, contact)} onMouseEnter={closeMega}>
                  <LuCircleUser aria-hidden="true" className="size-[calc(1.6*var(--landing-hu))]" />
                  <span className="text-[calc(1.6*var(--landing-hu))]">Iniciar sesión</span>
                </SiteLink>
              </div>

              <div
                className={cn(
                  'relative z-25 flex w-full items-center justify-between gap-24 transition-[padding] duration-250 md:pt-14',
                  scrolled && 'md:pt-0',
                )}
              >
                <SiteLink href="/" aria-label="Inicio" className="z-13 flex w-120 md:relative md:top-4 md:ml-8 md:w-auto">
                  <Logo className="h-20 w-auto md:h-[calc(3.32*var(--landing-hu))]" />
                </SiteLink>
                <nav aria-label="Navegación" className="ml-auto max-lg:hidden">
                  <ul className="flex items-center gap-[calc(3*var(--landing-hu))]">
                    {NAV_ITEMS.map(({ key, label }) => (
                      <li key={key} className="flex">
                        <button
                          type="button"
                          data-mega-trigger={key}
                          aria-expanded={mega === key}
                          aria-controls="header-mega-menu"
                          onMouseEnter={() => openMega(key)}
                          onClick={() => openMega(key)}
                          className={cn(
                            'flex items-center gap-[calc(0.8*var(--landing-hu))] rounded-[calc(6*var(--landing-rem))] px-[calc(1*var(--landing-hu))] py-11 text-[calc(1.6*var(--landing-hu))]/[1.2] font-medium transition-colors duration-150',
                            mega === key ? 'text-landing-brand' : off,
                          )}
                        >
                          {label}
                          <ArrowIcon name="flecha" className="h-[calc(0.6*var(--landing-hu))] w-[calc(0.9*var(--landing-hu))]" />
                        </button>
                      </li>
                    ))}
                    {NAV_LINKS.map((l) => (
                      <li key={l.href} className="flex">
                        <SiteLink href={l.href} onMouseEnter={closeMega} className={cn('text-[calc(1.6*var(--landing-hu))]/[1.2] font-medium transition-colors duration-150', off)}>
                          {l.title}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="ml-[2.54%] flex items-center gap-[calc(1.2*var(--landing-hu))] max-lg:hidden">
                  <Button href="/demo" target="_blank" variant="primary" size="nav">Ver demo</Button>
                  <Button size="nav" target="_blank">{TRIAL_CTA}</Button>
                </div>
              </div>

              <AnimatePresence>
                {mega && (
                  <motion.div
                    key="panel"
                    id="header-mega-menu"
                    role="region"
                    aria-label="Menú"
                    {...MEGA_PANEL}
                    className={cn(
                      'absolute -inset-x-27 overflow-hidden rounded-[calc(1.2*var(--landing-rem))] bg-white pb-8',
                      scrolled ? 'top-[calc(-1.64*var(--landing-rem))] pt-66' : 'top-[calc(-2.75*var(--landing-rem))] pt-119',
                    )}
                  >
                    <motion.div
                      key={mega}
                      {...MEGA_CONTENT}
                      data-mega-content={mega}
                      className="px-27 pt-32 pb-27"
                    >
                      <MegaContent id={mega} onNavigate={closeMega} />
                    </motion.div>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-8 landing-gradient-line" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="z-14 flex items-center gap-12 md:-mr-25 md:px-25 md:py-20 lg:hidden">
              {!menu && (
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-[calc(1.3*var(--landing-rem))]/[1.2] font-medium whitespace-nowrap md:gap-8 md:text-[calc(2.4*var(--landing-rem))]/[1.2]">
                  <WhatsappIcon className="size-16 md:size-28" /> WhatsApp
                </a>
              )}
              <button
                type="button"
                data-burger
                aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menu}
                onClick={() => {
                                setMenu(!menu);
                }}
                className="relative h-34 w-52 shrink-0 rounded-[calc(5*var(--landing-rem))] border border-landing-ink transition-colors duration-200 landing-hover:border-landing-brand landing-hover:bg-landing-brand landing-hover:text-white md:h-48 md:w-72"
              >
                {['top-[30%]', 'top-1/2', 'top-[70%]'].map((top, i) => (
                  <span
                    key={top}
                    className={cn(
                      'absolute left-1/2 h-px w-24 -translate-x-1/2 -translate-y-1/2 bg-current transition-all duration-250 md:w-33',
                      menu ? 'top-1/2' : top,
                      menu && ['rotate-45', 'scale-x-0 opacity-0', '-rotate-45'][i],
                    )}
                  />
                ))}
              </button>
            </div>
          </div>

        </div>
        {menu && <MobileMenu onNavigate={() => setMenu(false)} />}
      </header>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar menú"
        onClick={closeMega}
        className={cn(
          'fixed inset-0 z-11 bg-[rgba(33,26,28,0.8)] transition-opacity duration-300 max-lg:hidden',
          mega ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
    </>
  );
}
