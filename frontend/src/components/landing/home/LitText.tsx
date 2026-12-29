import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import type { TLitPart } from '@/types/landing/hero';
import { cn } from '@/utils/cn';

const split = (parts: readonly TLitPart[]) => parts.flatMap(({ text, image }) => [
  ...text.split(' ').map((word) => ({ word, image: undefined })),
  ...(image ? [{ word: '', image }] : []),
]);

/** Las palabras se encienden una a una con el scroll. */
export function LitText({ parts, className }: { parts: readonly TLitPart[]; className?: string }) {
  const PARTS = split(parts);
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.6', 'end 0.45'],
  });
  useMotionValueEvent(scrollYProgress, 'change', (p) =>
    setLit(Math.round(p * PARTS.length)),
  );
  return (
        <p ref={ref} className={cn('text-[calc(3.2*var(--landing-rem))]/[1.2] font-medium md:text-[calc(7*var(--landing-rem))]/[1.2]', className)}>
          {PARTS.map(({ word, image }, i) =>
            image ? (
              <span key={i}>
                <span
                  aria-hidden="true"
                  className={cn(
                    'mx-[0.12em] inline-flex h-[0.86em] items-center gap-[0.18em] rounded-full align-[-0.08em] transition-[filter,opacity] duration-400',
                    i >= lit && 'opacity-50 grayscale',
                  )}
                >
                  {image === 'sello' ? (
                    <img src={isotipo} alt="" width={80} height={80} className="size-[0.95em]" />
                  ) : (
                    <span className="flex h-full items-center gap-[0.35em] rounded-full bg-landing-brand pr-[0.7em] pl-[0.5em] text-[0.62em] font-semibold text-white"><LuCheck aria-hidden="true" className="size-[0.9em]" strokeWidth={3} />Aceptada</span>
                  )}
                </span>{' '}
              </span>
            ) : (
              <span key={i} className={cn('transition-colors duration-200', i >= lit && 'text-landing-line')}>
                {word}{' '}
              </span>
            ),
          )}
        </p>
  );
}
