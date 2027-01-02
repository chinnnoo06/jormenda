import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TPricingTier } from '@/schemas/catalog/catalog.response.schemas';
import { cn } from '@/utils/cn';
import { pesosFromCents } from '@/utils/landing/pricing';
import { staggerItem } from '@/utils/motion/reveal';

const BARS = 6;

// Un tono por tramo, de lo más claro a lo más intenso; las barras encendidas crecen con el tramo.
const TONES = [
  { card: 'bg-card', title: 'dark', soft: 'text-secondary', on: 'bg-brand', off: 'bg-surface' },
  { card: 'bg-brand/10', title: 'dark', soft: 'text-secondary', on: 'bg-brand', off: 'bg-card' },
  { card: 'bg-main text-on-brand', title: 'light', soft: 'text-on-brand/80', on: 'bg-brand', off: 'bg-on-brand/15' },
  { card: 'bg-brand text-on-brand', title: 'light', soft: 'text-on-brand/80', on: 'bg-on-brand', off: 'bg-on-brand/30' },
] as const;

type TPriceTierCardProps = {
  tier: TPricingTier;
  index: number;
  count: number;
  annualMonthsPaid: number;
};

// El primer tramo cobra un precio fijo por todos sus lugares; los siguientes, por cada lugar de ese tramo.
export const PriceTierCard = ({ tier, index, count, annualMonthsPaid }: TPriceTierCardProps) => {
  const tone = TONES[index % TONES.length];
  const lit = count > 1 ? Math.round(1 + (index * (BARS - 1)) / (count - 1)) : BARS;
  const isBase = tier.baseCents !== null;
  const priceCents = tier.baseCents ?? tier.perWorkerCents ?? 0;
  const range = index === 0 ? `Hasta ${tier.maxWorkers} lugares` : `De ${tier.minWorkers} a ${tier.maxWorkers} lugares`;

  return (
    <motion.li variants={staggerItem} className={cn('flex min-w-0 flex-col gap-8 rounded-3xl p-6 lg:p-12', tone.card)}>
      <span aria-hidden="true" className="flex h-16 items-end gap-2 lg:h-24">
        {Array.from({ length: BARS }, (_, bar) => (
          <span key={bar} style={{ height: `${30 + (bar * 70) / (BARS - 1)}%` }} className={cn('w-4 rounded-full lg:w-6', bar < lit ? tone.on : tone.off)} />
        ))}
      </span>
      <div className="flex flex-col gap-1">
        <SectionTitle size="card" tone={tone.title}>{range}</SectionTitle>
        <p className={cn('text-sm lg:text-base', tone.soft)}>{isBase ? 'Un precio fijo por todos' : `Cada lugar del ${tier.minWorkers} al ${tier.maxWorkers}`}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-4xl font-semibold tracking-tight tabular-nums lg:text-6xl">{pesosFromCents(priceCents)}</p>
        <p className={cn('text-sm lg:text-base', tone.soft)}>
          {isBase ? 'al mes en total' : 'al mes por lugar'}, más IVA. Con el anual, {pesosFromCents(priceCents * annualMonthsPaid)} al año{isBase ? '' : ' por lugar'}.
        </p>
      </div>
    </motion.li>
  );
};
