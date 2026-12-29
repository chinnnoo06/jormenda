import { LuPlay } from 'react-icons/lu';
import { LeadForm } from '@/components/landing/forms/LeadForm';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { FormClosing } from '@/components/landing/trial/FormClosing';
import { PreviewNotice } from '@/components/landing/trial/PreviewNotice';
import { Checks } from '@/components/landing/ui/Checks';
import { Photo } from '@/components/landing/ui/Photo';
import { H2, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { DEMO_AUDIENCE, DEMO_PARTS } from '@/utils/data/landing/demo';
import { TRIAL } from '@/utils/data/landing/pricing';
import { VIDEOS } from '@/utils/data/landing/videos';

// `/demo`
export function DemoPage() {
  return (
    <>
      <section className="landing-shell mt-30 md:mt-40">
        <PreviewNotice>Este formulario es una muestra: tus datos no se guardan ni se envían.</PreviewNotice>
        <div className={cn('mx-auto mt-30 grid md:mt-40 max-w-1400 items-start gap-40 lg:grid-cols-[1fr_minmax(0,calc(60*var(--landing-rem)))] lg:gap-90', TABLET)}>
          <div className="lg:pt-30">
            <p className="text-[calc(1.6*var(--landing-rem))]/[1.3] font-medium text-landing-brand md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Demo en video</p>
            <h1 className="mt-14 text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.03] font-semibold tracking-[-0.025em] text-balance md:mt-20 md:text-[calc(7.6*var(--landing-rem))]/[1]">Mira Jormenda <span className="text-landing-brand">por dentro</span></h1>
            <p className="mt-18 mb-26 max-w-560 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-28 md:mb-36 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">Una jornada completa: cómo la registra tu gente, cómo se corrige y cómo queda el reporte.</p>
            <Checks items={['Dura menos de un minuto', 'La ves cuando quieras, sin agendar', 'Sin instalar nada']} />
            <a href="#formulario" aria-label="Dejar mis datos para ver la demo" className="group relative mt-50 block aspect-video max-w-620 overflow-hidden rounded-[calc(2.4*var(--landing-rem))] max-lg:hidden">
              <img src={VIDEOS.demo.poster} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-landing-hover:scale-103" />
              <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-84 -translate-1/2 items-center justify-center rounded-full bg-white text-landing-brand shadow-[0_calc(1*var(--landing-rem))_calc(3*var(--landing-rem))_rgba(33,26,28,0.3)]"><LuPlay aria-hidden="true" className="ml-4 size-[38%] fill-current" /></span>
            </a>
          </div>
          <LeadForm kind="demo" />
        </div>
      </section>
      <ArtCards title="Esto vas a ver" items={DEMO_PARTS.map((p) => ({ ...p }))} />
      <section className="landing-shell mt-96 md:mt-200">
        <h2 className={cn(H2, 'mb-40 md:mb-70')}>Para cada quien, lo suyo</h2>
        <ul className="grid gap-34 md:grid-cols-3 md:gap-40">
          {DEMO_AUDIENCE.map((f) => (
            <li key={f.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-landing-card-sm md:rounded-landing-card"><Photo name={f.photo} alt={f.alt} sizes="(max-width: 767px) 100vw, 31vw" /></div>
              <h3 className="mt-20 text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:mt-28 md:text-[calc(2.8*var(--landing-rem))]/[1.2]">{f.title}</h3>
              <p className="mt-6 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-10 md:text-[calc(2*var(--landing-rem))]/[1.4]">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <FormClosing title="Primero mírala. Después decides" text={`Si te convence, la pruebas ${TRIAL.days} días gratis y sin tarjeta.`} cta="Ver la demo" />
    </>
  );
}
