import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { cn } from '@/utils/cn';
import { CTA_PEOPLE } from '@/utils/data/landing/ctaBreaker';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

/** Cierre: patrón y trabajador se acercan con el scroll y el sello aparece donde se juntan. */
export function CtaBreaker({ title = ['Que cada hora cuente.', 'Empieza con Jormenda'], cta = TRIAL_CTA }: { title?: [string, string]; cta?: string }) {
  return (
    <section id="cta-breaker" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      {/* --q es el avance con suavizado cúbico de salida; --s, el del sello, que llega al final. */}
      <ScrollVar offset={['start end', 'center 0.55']} className="relative overflow-hidden rounded-landing-card-sm bg-brand px-5 py-15 text-on-brand [--i:calc(1-var(--p,0))] [--q:calc(1-var(--i)*var(--i)*var(--i))] [--s:clamp(0,(var(--p,0)-0.75)*4,1)] motion-reduce:[--q:1] motion-reduce:[--s:1] md:rounded-landing-card md:py-27.5">
        <svg aria-hidden="true" viewBox="0 0 1200 500" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" className="absolute top-1/2 left-1/2 w-[130%] -translate-1/2 text-brand-hover/55 max-md:w-[230%]">
          <path pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: 'calc(1 - var(--q))' }} d="M20 330C140 120 250 60 270 150C290 250 170 430 130 380C90 320 330 180 430 200C510 220 420 340 470 340C540 340 580 180 640 190C690 200 630 330 690 330C770 330 800 150 880 160C940 170 860 330 940 320C1020 310 1090 240 1190 210" />
        </svg>
        <div className="relative flex flex-col items-center text-center">
          <div aria-hidden="true" className="relative flex justify-center">
            {CTA_PEOPLE.map((f) => (
              <div key={f.name} style={{ transform: `translateX(calc(${f.side} * (1 - var(--q)) * 38vw))` }} className={cn('relative size-37.5 md:size-75', f.side < 0 ? '-mr-3.5 md:-mr-6.5' : '-ml-3.5 md:-ml-6.5')}>
                <span className="absolute inset-0 overflow-hidden rounded-full ring-6 ring-brand md:ring-10"><Photo name={f.name} sizes="(max-width: 767px) 150px, 300px" /></span>
                <span className={cn('absolute bottom-1.5 rounded-full bg-card px-3.5 py-2 text-[14px]/none font-semibold whitespace-nowrap text-main md:bottom-5 md:px-5.5 md:py-3.25 md:text-[19px]/none', f.side < 0 ? 'left-0' : 'right-0')}>{f.label}</span>
              </div>
            ))}
            <span style={{ transform: 'translate(-50%, -50%) scale(var(--s)) rotate(calc((1 - var(--s)) * -40deg))' }} className="absolute top-1/2 left-1/2 z-2 flex size-14.5 items-center justify-center rounded-full bg-card shadow-[0_10px_30px_rgba(33,26,28,0.3)] md:size-27.5">
              <img src={isotipo} alt="" width={60} height={60} className="size-8 md:size-15" />
            </span>
          </div>
          <h2 className="mt-8.5 text-[30px]/[1.1] font-semibold tracking-[-0.02em] text-balance md:mt-15 md:text-[72px]/[1.02]">{title[0]} <br />{title[1]}</h2>
          <LinkButton href={TRIAL_HREF} variant="light" className="mt-6.5 md:mt-11.5">{cta}</LinkButton>
        </div>
      </ScrollVar>
    </section>
  );
}
