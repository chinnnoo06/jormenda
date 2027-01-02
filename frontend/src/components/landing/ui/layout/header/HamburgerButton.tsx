import { BUTTON_VARIANT } from '@/components/landing/ui/buttons/styles';
import { cn } from '@/utils/cn';

const LINES = [
  { closed: '-translate-y-1.5', open: 'rotate-45' },
  { closed: '', open: 'opacity-0' },
  { closed: 'translate-y-1.5', open: '-rotate-45' },
];

export const HamburgerButton = ({ open, toggleMenu }: { open: boolean; toggleMenu: () => void }) => {
  return (
    <button
      type="button"
      onClick={toggleMenu}
      aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
      aria-expanded={open}
      aria-controls="mobile-nav"
      className={cn('relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-3xl outline-none transition-colors duration-300', BUTTON_VARIANT.outline)}
    >
      {LINES.map((line, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={cn('absolute h-px w-4 bg-current transition-all duration-300', open ? line.open : line.closed)}
        />
      ))}
    </button>
  );
};
