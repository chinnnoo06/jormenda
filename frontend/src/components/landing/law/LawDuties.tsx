import { motion } from 'framer-motion';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT, SOURCE_STPS } from '@/utils/data/landing/law';
import { LAW_DUTIES } from '@/utils/data/landing/lawPage';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

// Las tres obligaciones del registro, cada una con su número en grande; la de en medio, en rojo.
export const LawDuties = () => (
  <section id="pide" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader
      layout="split"
      title="Qué pide la ley"
      text={
        <>
          Tres obligaciones y <strong>ninguna te pide comprar un aparato</strong>.
        </>
      }
    />
    <Reveal variants={staggerParent()}>
      <ul className="grid gap-4 lg:grid-cols-3">
        {LAW_DUTIES.map(([title, text], i) => (
          <motion.li
            key={title}
            variants={staggerItem}
            className={cn('flex min-h-72 flex-col justify-between gap-12 rounded-3xl p-6 lg:min-h-96 lg:p-12', i === 1 ? 'bg-brand text-on-brand' : 'bg-card')}
          >
            <span aria-hidden="true" className={cn('text-7xl leading-none font-semibold tracking-tight lg:text-8xl', i !== 1 && 'text-brand')}>
              {i + 1}
            </span>
            <div className="flex flex-col gap-2">
              <SectionTitle size="card" tone={i === 1 ? 'light' : 'dark'}>{title}</SectionTitle>
              <p className={cn('text-sm lg:text-base', i === 1 ? 'text-on-brand/80' : 'text-secondary')}>{text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </Reveal>
    <p className="max-w-5xl text-sm text-secondary lg:text-base">
      Artículo 132, fracción XXXIV, de la Ley Federal del Trabajo. {SOURCE_LFT} {SOURCE_STPS} <UnderlineLink href="/recursos/guia-stps">Leer la guía completa</UnderlineLink>
    </p>
  </section>
);
