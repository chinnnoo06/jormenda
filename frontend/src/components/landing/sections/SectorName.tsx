import { type PointerEvent, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { Photo } from '@/components/landing/ui/Photo';
import { cn } from '@/utils/cn';
import { FOLLOW_SPRING, TILT_SPRING } from '@/utils/motion/sectors';

export function SectorName({ name, image, last }: { name: string; image: string; last: boolean }) {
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
      rotate.set(Math.max(-20, Math.min(20, e.movementX * 1.5)));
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
      className={cn('group relative flex items-baseline', over && 'z-2')}
    >
      <motion.span aria-hidden="true" style={{ x, y, rotate }} className="pointer-events-none absolute top-0 left-0 z-1">
        <motion.span
          initial={false}
          animate={{ opacity: over ? 1 : 0, scale: over ? 1 : 0.3 }}
          transition={{ duration: over ? 1.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative block h-190 w-130 overflow-hidden rounded-[calc(1*var(--landing-rem))] shadow-[0_8px_24px_rgba(37,41,46,0.12)]"
        >
          <Photo name={image} sizes="200px" />
        </motion.span>
      </motion.span>
      <span className="text-[calc(3*var(--landing-rem))]/[1.3] font-medium transition-colors md:text-[calc(7*var(--landing-rem))]/[1.2276] duration-250 group-landing-hover:text-landing-brand">{name}</span>
      {!last && <span aria-hidden="true" className="mx-8 text-[calc(3*var(--landing-rem))]/[1.3] md:mx-14 md:text-[calc(7*var(--landing-rem))]/[1.2276] font-medium select-none">·</span>}
    </li>
  );
}
