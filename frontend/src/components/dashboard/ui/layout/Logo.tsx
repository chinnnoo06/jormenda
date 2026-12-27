import { cn } from '@/utils/cn';
import lockupColor from '@/assets/media/jormenda-lockup-color.svg';
import lockupNegative from '@/assets/media/jormenda-lockup-negativo.svg';
import isotypeColor from '@/assets/media/jormenda-isotipo-color.svg';
import isotypeNegative from '@/assets/media/jormenda-isotipo-negativo.svg';

type TLogoProps = {
  variant?: 'lockup' | 'isotype';
  version?: 'auto' | 'color' | 'negative';
  className?: string;
};

const SOURCES = {
  lockup: { color: lockupColor, negative: lockupNegative },
  isotype: { color: isotypeColor, negative: isotypeNegative },
} as const;

const SIZE = { lockup: 'h-8 w-auto', isotype: 'size-8' } as const;

export const Logo = ({ variant = 'lockup', version = 'auto', className = '' }: TLogoProps) => {
  if (version !== 'auto') return <img src={SOURCES[variant][version]} alt="Jormenda" className={cn(SIZE[variant], className)} />;

  // El tema solo oculta (dark:hidden / not-dark:hidden), nunca pone un display: así un `md:hidden` de afuera se respeta
  // en los dos temas (un `dark:block` le ganaba por especificidad).
  return (
    <>
      <img src={SOURCES[variant].color} alt="Jormenda" className={cn(SIZE[variant], 'dark:hidden', className)} />
      <img src={SOURCES[variant].negative} alt="" aria-hidden className={cn(SIZE[variant], 'not-dark:hidden', className)} />
    </>
  );
};
