import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { CTA_PEOPLE } from '@/utils/data/landing/ctaBreaker';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

type TCtaBreakerProps = {
  title?: string;
  cta?: string;
};

// Cierre de cada página (siempre la última sección, por eso lleva también el margen de abajo): patrón y trabajador se acercan
// con el scroll y el sello aparece donde se juntan.
export const CtaBreaker = ({ title = 'Que cada hora cuente. Empieza con Jormenda', cta = TRIAL_CTA }: TCtaBreakerProps) => (
  <section id="empieza" className="mx-auto my-24 w-full max-w-[1600px] px-4 lg:my-32 lg:px-8">
    {/* --q es el avance con suavizado cúbico de salida; --s, el del sello, que llega al final. */}
    <ScrollVar
      offset={['start end', 'center 0.55']}
      className="relative overflow-hidden rounded-3xl bg-brand px-6 py-24 text-on-brand [--i:calc(1-var(--p,0))] [--q:calc(1-var(--i)*var(--i)*var(--i))] [--s:clamp(0,(var(--p,0)-0.75)*4,1)] motion-reduce:[--q:1] motion-reduce:[--s:1] lg:px-12 lg:py-32"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        fill="none"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-1/2 left-1/2 w-[230%] -translate-1/2 text-brand-hover/55 lg:w-[130%]"
      >
        <path
          pathLength={1}
          strokeDasharray="1"
          style={{ strokeDashoffset: 'calc(1 - var(--q))' }}
          d="M20 330C140 120 250 60 270 150C290 250 170 430 130 380C90 320 330 180 430 200C510 220 420 340 470 340C540 340 580 180 640 190C690 200 630 330 690 330C770 330 800 150 880 160C940 170 860 330 940 320C1020 310 1090 240 1190 210"
        />
      </svg>
      <div className="relative flex flex-col items-center gap-8 text-center">
        <div aria-hidden="true" className="relative isolate flex justify-center">
          {CTA_PEOPLE.map((person) => (
            <div
              key={person.name}
              style={{ transform: `translateX(calc(${person.side} * (1 - var(--q)) * 38vw))` }}
              className={cn('relative size-36 lg:size-72', person.side < 0 ? '-mr-4 lg:-mr-6' : '-ml-4 lg:-ml-6')}
            >
              <span className="absolute inset-0 overflow-hidden rounded-full ring-6 ring-brand lg:ring-10">
                <Photo name={person.name} sizes="(max-width: 1023px) 144px, 288px" />
              </span>
              <span className={cn('absolute bottom-2 rounded-3xl bg-card px-4 py-2 text-sm font-medium whitespace-nowrap text-main lg:bottom-4 lg:text-base', person.side < 0 ? 'left-0' : 'right-0')}>
                {person.label}
              </span>
            </div>
          ))}
          <span
            style={{ transform: 'translate(-50%, -50%) scale(var(--s)) rotate(calc((1 - var(--s)) * -40deg))' }}
            className="absolute top-1/2 left-1/2 z-10 flex size-14 items-center justify-center rounded-full bg-card shadow-md lg:size-28"
          >
            <img src={isotipo} alt="" width={64} height={64} className="size-8 lg:size-16" />
          </span>
        </div>
        <SectionTitle size="hero" as="h2" tone="light" align="center" className="max-w-5xl">{title}</SectionTitle>
        <LinkButton href={TRIAL_HREF} variant="light">{cta}</LinkButton>
      </div>
    </ScrollVar>
  </section>
);
