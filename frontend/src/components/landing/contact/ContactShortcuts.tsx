import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { HiArrowRight } from 'react-icons/hi2';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { CONTACT_SHORTCUTS } from '@/utils/data/landing/contact';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

// Para quien busca algo concreto: probar, ver la demo, calcular el precio o leer las preguntas, sin escribirnos.
export const ContactShortcuts = () => (
  <section id="atajos" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader
      layout="split"
      title="Quizá no necesitas escribirnos"
      text={
        <>
          Lo que más nos piden <strong>ya está a un clic</strong>.
        </>
      }
    />
    <Reveal variants={staggerParent()}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CONTACT_SHORTCUTS.map(({ href, icon: Icon, title, text }) => (
          <motion.li key={href} variants={staggerItem}>
            <Link to={href} className="group flex h-full flex-col justify-between gap-12 rounded-3xl bg-card p-6 transition-colors duration-300 hover:bg-brand/10 lg:p-12">
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-3xl bg-brand/10 text-brand lg:size-14">
                <Icon className="size-5 lg:size-5.5" />
              </span>
              <span className="flex flex-col gap-2">
                <SectionTitle size="card">{title}</SectionTitle>
                <span className="text-sm text-secondary lg:text-base">{text}</span>
                <span className="mt-2 flex items-center gap-2 text-sm font-medium text-main transition-colors duration-300 group-hover:text-brand lg:text-base">
                  Ir
                  <HiArrowRight aria-hidden="true" className="size-4.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-5" />
                </span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Reveal>
  </section>
);
