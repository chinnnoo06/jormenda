import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { HiOutlineCheck } from 'react-icons/hi2';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import type { TWipePart } from '@/types/landing/wipe';
import { cn } from '@/utils/cn';
import { wipeOnScroll } from '@/utils/motion/wipe';

type TTag = 'p' | 'h1' | 'h2' | 'h3';

type TWipeTextProps = {
  parts: readonly TWipePart[];
  as?: TTag;
  tone?: 'dark' | 'light';
  className?: string;
};

type TToken = { word: string; brand?: boolean; image?: undefined } | { word?: undefined; brand?: undefined; image: TWipePart['image'] };

const TONE = {
  dark: { text: 'text-main', muted: 'text-line' },
  light: { text: 'text-on-brand', muted: 'text-on-brand/30' },
} as const;

const toTokens = (parts: readonly TWipePart[]): TToken[] =>
  parts.flatMap(({ text, brand, image }) => [
    ...text.split(' ').filter(Boolean).map((word) => ({ word, brand })),
    ...(image ? [{ image }] : []),
  ]);

// Las medidas van en `em` para que la imagen crezca con el texto.
const Image = ({ image, muted }: { image: TWipePart['image']; muted?: boolean }) => (
  <span aria-hidden="true" className={cn('mx-[0.12em] inline-flex h-[0.86em] items-center align-[-0.08em]', muted && 'opacity-50 grayscale')}>
    {image === 'sello' ? (
      <img src={isotipo} alt="" width={80} height={80} className="size-[0.95em]" />
    ) : (
      <span className="flex h-full items-center gap-[0.35em] rounded-xl bg-brand pr-[0.7em] pl-[0.5em] text-[0.62em] font-medium text-on-brand">
        <HiOutlineCheck aria-hidden="true" className="size-[0.9em] stroke-3" />
        Aceptada
      </span>
    )}
  </span>
);

const Token = ({ token, muted }: { token: TToken; muted?: boolean }) =>
  token.image ? <Image image={token.image} muted={muted} /> : <span className={cn(!muted && token.brand && 'text-brand')}>{token.word}</span>;

const WipeToken = ({ token, index, total, progress }: { token: TToken; index: number; total: number; progress: MotionValue<number> }) => {
  const step = (wipeOnScroll.end - wipeOnScroll.start) / total;
  const start = wipeOnScroll.start + index * step;
  const opacity = useTransform(progress, [start, start + step * wipeOnScroll.overlap], [0, 1]);

  return (
    <motion.span style={{ opacity }}>
      <Token token={token} />
    </motion.span>
  );
};

// Abajo, el texto completo en tono tenue (es el que leen los lectores de pantalla); encima, una copia que se enciende
// palabra por palabra con el scroll. Las dos capas heredan el tamaño del contenedor, así que se acomodan igual.
const AnimatedWipe = ({ tokens, as: Tag, tone, className }: { tokens: TToken[]; as: TTag; tone: 'dark' | 'light'; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: wipeOnScroll.offset });
  const space = (i: number) => (i < tokens.length - 1 ? ' ' : '');

  return (
    <div ref={ref} className={cn('relative', className)}>
      <Tag className={TONE[tone].muted}>
        {tokens.map((token, i) => <span key={i}><Token token={token} muted />{space(i)}</span>)}
      </Tag>
      <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0', TONE[tone].text)}>
        {tokens.map((token, i) => (
          <span key={i}>
            <WipeToken token={token} index={i} total={tokens.length} progress={scrollYProgress} />
            {space(i)}
          </span>
        ))}
      </span>
    </div>
  );
};

// Texto que se descubre palabra por palabra con el scroll (la frase de `Quote` y `Lit`, o un título que se anima). Con
// «reducir movimiento» se muestra encendido desde el inicio.
export const WipeText = ({ parts, as = 'p', tone = 'dark', className }: TWipeTextProps) => {
  const reduced = useReducedMotion();
  const tokens = toTokens(parts);

  if (!reduced) return <AnimatedWipe tokens={tokens} as={as} tone={tone} className={className} />;

  const Tag = as;
  return (
    <Tag className={cn(TONE[tone].text, className)}>
      {tokens.map((token, i) => <span key={i}><Token token={token} />{i < tokens.length - 1 ? ' ' : ''}</span>)}
    </Tag>
  );
};
