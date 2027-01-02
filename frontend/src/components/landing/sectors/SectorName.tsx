import { type PointerEvent, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { Photo } from '@/components/landing/ui/Photo';
import { cn } from '@/utils/cn';
import { FOLLOW_SPRING, PHOTO_HIDDEN_SCALE, PHOTO_HIDE, PHOTO_SHOW, TILT_MAX, TILT_PER_PX, TILT_SPRING } from '@/utils/motion/sectors';

type TSectorNameProps = {
  name: string;
  image: string;
  last: boolean;
};

const NAME = 'text-3xl leading-tight font-semibold tracking-tight md:text-4xl lg:text-5xl xl:text-6xl';

export const SectorName = ({ name, image, last }: TSectorNameProps) => {
  const item = useRef<HTMLLIElement>(null);
  const [over, setOver] = useState(false);
  const x = useSpring(0, FOLLOW_SPRING);
  const y = useSpring(0, FOLLOW_SPRING);
  const rotate = useSpring(0, TILT_SPRING);

  const track = (e: PointerEvent, jump = false) => {
    const box = item.current?.getBoundingClientRect();
    if (!box || e.pointerType === 'touch') return;
    const nx = e.clientX - box.left;
    const ny = e.clientY - box.top;
    if (jump) {
      x.jump(nx);
      y.jump(ny);
    } else {
      x.set(nx);
      y.set(ny);
      rotate.set(Math.max(-TILT_MAX, Math.min(TILT_MAX, e.movementX * TILT_PER_PX)));
    }
  };

  return (
    <li
      ref={item}
      onPointerEnter={(e) => {
        track(e, true);
        setOver(e.pointerType !== 'touch');
      }}
      onPointerMove={track}
      onPointerLeave={() => setOver(false)}
      className={cn('group relative flex items-baseline', over && 'z-10')}
    >
      <motion.span aria-hidden="true" style={{ x, y, rotate }} className="pointer-events-none absolute top-0 left-0 z-10">
        <motion.span
          initial={false}
          animate={{ opacity: over ? 1 : 0, scale: over ? 1 : PHOTO_HIDDEN_SCALE }}
          transition={over ? PHOTO_SHOW : PHOTO_HIDE}
          className="relative block h-48 w-32 overflow-hidden rounded-3xl shadow-md"
        >
          <Photo name={image} sizes="200px" />
        </motion.span>
      </motion.span>
      <span className={cn(NAME, 'transition-colors duration-300 group-hover:text-brand')}>{name}</span>
      {!last && (
        <span aria-hidden="true" className={cn(NAME, 'mx-2 select-none lg:mx-4')}>
          ·
        </span>
      )}
    </li>
  );
};
