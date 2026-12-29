import { DealCard } from '@/components/landing/art/DealCard';
import { Button } from '@/components/landing/ui/Button';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { POWER } from '@/utils/data/landing/power';

export function Power() {
  return (
    <section id="superpoder" className="mt-96 md:mt-200">
      <ScrollVar className="landing-shell flex flex-col-reverse gap-40 max-md:pb-120 md:ml-0 md:landing-cols md:items-center">
        <div className="relative md:col-span-7">
          <div className="relative aspect-[4/5] md:aspect-[1806/2500] md:rounded-r-landing-card w-full overflow-hidden">
            <Photo name="barista" alt="Trabajador de una cafetería preparando café" sizes="(max-width: 767px) 100vw, 60vw" />
          </div>
          <div aria-hidden="true" className="absolute top-[92%] left-1/2 z-2 -translate-1/2 text-[calc(1.3*var(--landing-rem))] md:top-[74%] md:left-[80%] md:text-[calc(2*var(--landing-rem))]"><DealCard /></div>
        </div>
        <div className="flex flex-col items-start gap-16 md:col-span-5 md:pl-60 md:[transform:translateY(calc(-20%+40%*var(--p,0)))] md:gap-36">
          <h2 className="text-[length:min(calc(6*var(--landing-rem)),16vw)]/none font-semibold md:text-[calc(9.2*var(--landing-rem))]/none">{POWER.title[0]} <br />
            {POWER.title[1]}</h2>
          <p className="max-w-490 pr-20 text-[calc(2*var(--landing-rem))]/[1.4] font-medium text-landing-mute md:pr-0 md:text-[calc(2.4*var(--landing-rem))]/[1.33]">
            <strong className="font-medium text-landing-ink">{POWER.strong}</strong>
            {POWER.text}
          </p>
          <Button href="/sirve-como-prueba" className="mt-5">{POWER.cta}</Button>
        </div>
      </ScrollVar>
    </section>
  );
}
