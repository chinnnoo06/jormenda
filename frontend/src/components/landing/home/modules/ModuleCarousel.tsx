import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import { ArtFit } from '@/components/landing/illustrations/ArtFit';
import { IconButton } from '@/components/landing/ui/buttons/IconButton';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import { useDragCarousel } from '@/hooks/landing/useDragCarousel';
import type { TModuleTab } from '@/types/landing/modules';
import { cn } from '@/utils/cn';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

const TONE = ['bg-brand/15', 'bg-main', 'bg-brand'];

export const ModuleCarousel = ({ tab }: { tab: TModuleTab }) => {
  const { viewport, track, index, limits, dragHandlers, actions } = useDragCarousel();

  return (
    <div className="flex flex-col gap-4">
      <Reveal variants={staggerParent()}>
        <div ref={viewport} {...dragHandlers} className="w-full cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing">
          <div ref={track} className="flex w-max gap-4 px-4 lg:px-[max(2rem,calc((100vw-1600px)/2+2rem))]">
            {tab.cards.map((card, i) => (
              <motion.article
                key={card.title}
                variants={staggerItem}
                style={{ '--ratio': card.ratio.join('/') } as CSSProperties}
                className="flex w-80 shrink-0 flex-col gap-4 lg:w-min"
              >
                <div className={cn('relative h-90 overflow-hidden rounded-3xl lg:aspect-(--ratio) lg:h-110', TONE[i % TONE.length])}>
                  {card.art ? <ArtFit name={card.art} /> : <Photo name={card.photo} alt={card.alt} sizes="(max-width: 1023px) 320px, 50vw" />}
                </div>
                <div className="max-w-md text-sm text-secondary lg:text-base">
                  <h3 className="mr-1 inline font-semibold text-main">{card.title}</h3>{' '}
                  <p className="inline">{card.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Reveal>
      <div className="mx-auto w-full max-w-[1600px] px-4 lg:px-8">
        <div className="flex items-center gap-4 lg:hidden">
          <Dots count={tab.cards.length} active={index} onSelect={actions.settle} label="Seleccionar módulo destacado" />
          <SwipeHint />
        </div>
        {!limits.fits && (
          <div className="flex gap-2 max-lg:hidden">
            <IconButton aria-label="Desplazar carrusel hacia la izquierda" disabled={limits.start} onClick={() => actions.step(-1)}>
              <HiOutlineArrowLeft aria-hidden="true" />
            </IconButton>
            <IconButton aria-label="Desplazar carrusel hacia la derecha" disabled={limits.end} onClick={() => actions.step(1)}>
              <HiOutlineArrowRight aria-hidden="true" />
            </IconButton>
          </div>
        )}
      </div>
    </div>
  );
};
