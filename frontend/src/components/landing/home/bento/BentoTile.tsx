import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { staggerItem } from '@/utils/motion/reveal';

type TBentoTileProps = { className?: string; children: ReactNode };

export const BentoTile = ({ className, children }: TBentoTileProps) => (
  <motion.article variants={staggerItem} className={cn('relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-3xl p-6 lg:min-h-130 lg:p-12', className)}>
    {children}
  </motion.article>
);
