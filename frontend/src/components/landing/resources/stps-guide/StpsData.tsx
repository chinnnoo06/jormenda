import { motion } from 'framer-motion';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { STPS_DATA } from '@/utils/data/landing/stpsGuide';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

// Qué datos lleva el registro (disposición Cuarta): de la jornada, de la empresa y de la persona. La primera tarjeta, en rojo.
export const StpsData = () => (
  <section id="datos" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader
      layout="center"
      title="Qué datos lleva el registro"
      text={
        <>
          Cada marca tiene que poder decir <strong>quién trabajó, para quién y cuánto</strong>. Son tres grupos de datos.
        </>
      }
    />
    <Reveal variants={staggerParent()}>
      <ul className="grid gap-4 lg:grid-cols-3">
        {STPS_DATA.map(({ title, items }, index) => (
          <motion.li key={title} variants={staggerItem} className={cn('flex min-w-0 flex-col gap-6 rounded-3xl p-6 lg:p-12', index ? 'bg-card' : 'bg-brand text-on-brand')}>
            <SectionTitle size="card" tone={index ? 'dark' : 'light'}>{title}</SectionTitle>
            <ul className="text-sm lg:text-base">
              {items.map((item) => (
                <li key={item} className={cn('border-t py-4', index ? 'border-line' : 'border-on-brand/30')}>{item}</li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ul>
    </Reveal>
    <p className="text-sm text-secondary lg:text-base">Disposición Cuarta.</p>
  </section>
);
