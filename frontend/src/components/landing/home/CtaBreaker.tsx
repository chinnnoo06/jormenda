import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { Button } from '@/components/landing/ui/Button';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { cn } from '@/utils/cn';
import { CTA_PEOPLE } from '@/utils/data/landing/ctaBreaker';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';

/** Cierre: patrón y trabajador se acercan con el scroll y el sello aparece donde se juntan. */
export function CtaBreaker({ title = ['Que cada hora cuente.', 'Empieza con Jormenda'], cta = TRIAL_CTA }: { title?: [string, string]; cta?: string }) {
  return (
    <section id="cta-breaker" className="landing-shell mt-96 md:mt-200">
      {/* --q es el avance con suavizado cúbico de salida; --s, el del sello, que llega al final. */}
      <ScrollVar offset={['start end', 'center 0.55']} className="relative overflow-hidden rounded-landing-card-sm bg-landing-brand px-20 py-60 text-white [--i:calc(1-var(--p,0))] [--q:calc(1-var(--i)*var(--i)*var(--i))] [--s:clamp(0,(var(--p,0)-0.75)*4,1)] motion-reduce:[--q:1] motion-reduce:[--s:1] md:rounded-landing-card md:py-110">
        <svg aria-hidden="true" viewBox="0 0 1200 500" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" className="absolute top-1/2 left-1/2 w-[130%] -translate-1/2 text-landing-brand-hover/55 max-md:w-[230%]">
          <path pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: 'calc(1 - var(--q))' }} d="M20 330C140 120 250 60 270 150C290 250 170 430 130 380C90 320 330 180 430 200C510 220 420 340 470 340C540 340 580 180 640 190C690 200 630 330 690 330C770 330 800 150 880 160C940 170 860 330 940 320C1020 310 1090 240 1190 210" />
        </svg>
        <div className="relative flex flex-col items-center text-center">
          <div aria-hidden="true" className="relative flex justify-center">
            {CTA_PEOPLE.map((f) => (
              <div key={f.name} style={{ transform: `translateX(calc(${f.side} * (1 - var(--q)) * 38vw))` }} className={cn('relative size-150 md:size-300', f.side < 0 ? '-mr-14 md:-mr-26' : '-ml-14 md:-ml-26')}>
                <span className="absolute inset-0 overflow-hidden rounded-full ring-6 ring-landing-brand md:ring-10"><Photo name={f.name} sizes="(max-width: 767px) 150px, 300px" /></span>
                <span className={cn('absolute bottom-6 rounded-full bg-white px-14 py-8 text-[calc(1.4*var(--landing-rem))]/none font-semibold whitespace-nowrap text-landing-ink md:bottom-20 md:px-22 md:py-13 md:text-[calc(1.9*var(--landing-rem))]/none', f.side < 0 ? 'left-0' : 'right-0')}>{f.label}</span>
              </div>
            ))}
            <span style={{ transform: 'translate(-50%, -50%) scale(var(--s)) rotate(calc((1 - var(--s)) * -40deg))' }} className="absolute top-1/2 left-1/2 z-2 flex size-58 items-center justify-center rounded-full bg-white shadow-[0_calc(1*var(--landing-rem))_calc(3*var(--landing-rem))_rgba(33,26,28,0.3)] md:size-110">
              <img src={isotipo} alt="" width={60} height={60} className="size-32 md:size-60" />
            </span>
          </div>
          <h2 className="mt-34 text-[calc(3*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] text-balance md:mt-60 md:text-[calc(7.2*var(--landing-rem))]/[1.02]">{title[0]} <br />{title[1]}</h2>
          <Button target="_blank" variant="light" size="large" className="mt-26 landing-hover:bg-landing-ink max-md:w-auto max-md:px-24 md:mt-46">{cta}</Button>
        </div>
      </ScrollVar>
    </section>
  );
}
