import { Signed } from '@/components/landing/ui/Signed';
import { cn } from '@/utils/cn';

type TSectionTitleProps = {
  children: string;
  highlight?: string;
  trail?: string;
  as?: THeading;
  size?: 'hero' | 'section' | 'feature' | 'card';
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  signed?: boolean;
  className?: string;
};

type THeading = 'h1' | 'h2' | 'h3';

const SIZE = {
  hero: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem]',
  section: 'text-3xl md:text-4xl lg:text-5xl xl:text-6xl',
  feature: 'text-2xl lg:text-4xl',
  card: 'text-xl lg:text-2xl',
} as const;

// La etiqueta sale del tamaño; `as` la cambia cuando hace falta (p. ej. un título grande que no es el de la página).
const HEADING: Record<keyof typeof SIZE, THeading> = {
  hero: 'h1',
  section: 'h2',
  feature: 'h3',
  card: 'h3',
};

const TONE = {
  dark: 'text-main',
  light: 'text-on-brand',
} as const;

// `left` no pone clase: así hereda la alineación del contenedor (el hero va a la izquierda en el celular y centrado desde md).
const ALIGN = {
  left: '',
  center: 'text-center',
} as const;

const BASE = 'font-semibold leading-tight tracking-tight text-balance';

// Todo título de la landing. `highlight` va en brand (con `signed`, además el trazo de firma animado); `trail` sigue después.
export const SectionTitle = ({
  children,
  highlight,
  trail,
  as,
  size = 'section',
  tone = 'dark',
  align = 'left',
  signed,
  className,
}: TSectionTitleProps) => {
  const Heading = as ?? HEADING[size];

  return (
    <Heading className={cn(BASE, SIZE[size], ALIGN[align], TONE[tone], className)}>
      {children}
      {highlight && (
        <>
          {' '}
          {signed ? <Signed className="whitespace-nowrap">{highlight}</Signed> : <span className="text-brand">{highlight}</span>}
        </>
      )}
      {trail && ` ${trail}`}
    </Heading>
  );
};
