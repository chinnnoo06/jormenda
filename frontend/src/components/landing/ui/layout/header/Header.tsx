import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineChevronDown } from 'react-icons/hi2';
import { HamburgerButton } from '@/components/landing/ui/layout/header/HamburgerButton';
import { MobileNav } from '@/components/landing/ui/layout/header/MobileNav';
import { MegaContent } from '@/components/landing/ui/layout/header/mega/MegaContent';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Logo } from '@/components/ui/Logo';
import { useHeader } from '@/hooks/landing/useHeader';
import { cn } from '@/utils/cn';
import { NAV_ITEMS, NAV_LINKS } from '@/utils/data/landing/navigation';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { MEGA_CONTENT, MEGA_PANEL } from '@/utils/motion/megaMenu';

export const Header = () => {
  const { scrolled, mega, menuVisible, actions } = useHeader();

  return (
    <>
      <header
        id="site-header"
        className={cn(
          'fixed inset-x-0 top-0 z-30 bg-page transition-shadow duration-300',
          (scrolled || menuVisible) && 'shadow-md',
        )}
      >
        <div aria-hidden="true" className="h-2 animate-landing-gradient bg-[linear-gradient(90deg,var(--color-brand),color-mix(in_oklab,var(--color-brand)_45%,transparent),var(--color-brand),color-mix(in_oklab,var(--color-brand)_45%,transparent),var(--color-brand))] bg-size-[200%_100%]" />

        <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between gap-6 px-4 lg:px-8">
          <div className="relative flex h-full min-w-0 flex-1 items-center" onMouseEnter={actions.keepMega} onMouseLeave={actions.leaveMega}>
            <div className="relative z-10 flex w-full items-center justify-between gap-8 min-[1440px]:grid min-[1440px]:grid-cols-[1fr_auto_1fr]">
              <Link to="/" aria-label="Inicio" className="flex w-fit shrink-0 rounded-3xl outline-none transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80">
                <Logo version="color" className="max-sm:hidden lg:max-xl:hidden" />
                <Logo variant="isotype" version="color" className="sm:max-lg:hidden xl:hidden" />
              </Link>

              <nav aria-label="Navegación" className="hidden lg:block">
                <ul className="flex items-center gap-2 xl:gap-4">
                  {NAV_ITEMS.map(({ key, label }) => (
                    <li key={key} className="flex">
                      <button
                        type="button"
                        data-mega-trigger={key}
                        aria-expanded={mega === key}
                        aria-controls="header-mega-menu"
                        onMouseEnter={() => actions.openMega(key)}
                        onClick={() => actions.openMega(key)}
                        className={cn(
                          'flex h-9 cursor-pointer items-center gap-1 rounded-3xl px-2 text-sm font-medium whitespace-nowrap xl:text-base outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand',
                          mega === key ? 'text-brand' : mega && 'text-secondary',
                        )}
                      >
                        {label}
                        <HiOutlineChevronDown aria-hidden="true" className="size-4.5 xl:size-5" />
                      </button>
                    </li>
                  ))}
                  {NAV_LINKS.map((link) => (
                    <li key={link.href} className="flex">
                      <Link to={link.href} onMouseEnter={actions.closeMega} className={cn('flex h-9 cursor-pointer items-center gap-1 rounded-3xl px-2 text-sm font-medium whitespace-nowrap xl:text-base outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand', mega && 'text-secondary')}>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex shrink-0 items-center gap-2 justify-self-end max-lg:hidden" onMouseEnter={actions.closeMega}>
                <LinkButton href="/iniciar-sesion" size="md" className="lg:h-8 lg:text-xs xl:h-9 xl:text-sm">Iniciar sesión</LinkButton>
                <LinkButton href={TRIAL_HREF} variant="dark" size="md" className="lg:h-8 lg:text-xs xl:h-9 xl:text-sm">{TRIAL_CTA}</LinkButton>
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
                  className="absolute top-0 -inset-x-6 overflow-hidden rounded-3xl bg-card pt-22 pb-2"
                >
                  <motion.div key={mega} {...MEGA_CONTENT} data-mega-content={mega} className="px-6 pt-8 pb-6">
                    <MegaContent id={mega} onNavigate={actions.closeMega} />
                  </motion.div>
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 animate-landing-gradient bg-[linear-gradient(90deg,var(--color-brand),color-mix(in_oklab,var(--color-brand)_45%,transparent),var(--color-brand),color-mix(in_oklab,var(--color-brand)_45%,transparent),var(--color-brand))] bg-size-[200%_100%]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <div className="flex items-center gap-2">
              <LinkButton href="/iniciar-sesion" size="md">Iniciar sesión</LinkButton>
              <LinkButton href={TRIAL_HREF} variant="dark" size="md" className="max-sm:hidden">{TRIAL_CTA}</LinkButton>
            </div>
            <HamburgerButton open={menuVisible} toggleMenu={actions.toggleMenu} />
          </div>
        </div>
      </header>

      <MobileNav menuVisible={menuVisible} closeMenu={actions.closeMenu} />

      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar menú"
        onClick={actions.closeMega}
        className={cn(
          'fixed inset-0 z-20 bg-main/50 transition-opacity duration-300 max-lg:hidden',
          mega ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
    </>
  );
};
