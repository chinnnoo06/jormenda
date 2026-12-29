import { DayBoard } from '@/components/landing/home/DayBoard';
import { DemoOverlay } from '@/components/landing/home/DemoOverlay';
import { Button } from '@/components/landing/ui/Button';
import { Signed } from '@/components/landing/ui/Signed';
import { HERO } from '@/utils/data/landing/hero';

export function Hero() {
  return (
    <section id="hero" className="landing-shell mt-120 overflow-x-clip md:mt-200">
      <div className="mx-auto flex max-w-1280 flex-col items-start md:items-center md:text-center">
        <p className="mb-14 text-[calc(1.4*var(--landing-rem))]/[1.21] font-medium text-landing-brand md:mb-24 md:text-[calc(1.8*var(--landing-rem))]/[1.2] md:max-lg:text-[calc(2.4*var(--landing-rem))]/[1.2]">{HERO.eyebrow}</p>
        <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.04] font-semibold tracking-[-0.025em] text-balance md:text-[calc(8.4*var(--landing-rem))]/[1]">
          {HERO.title} <Signed className="whitespace-nowrap">{HERO.highlight}</Signed>
        </h1>
        <p className="mt-24 max-w-780 text-[calc(1.7*var(--landing-rem))]/[1.4] text-balance md:mt-44 md:max-w-900 md:text-[calc(2.1*var(--landing-rem))]/[1.42] md:max-lg:text-[calc(2.8*var(--landing-rem))]/[1.42]">{HERO.description}</p>
        <div className="mt-28 flex flex-wrap items-center gap-22 md:mt-40 md:gap-30">
          <Button variant="primary" size="medium" target="_blank">{HERO.cta}</Button>
          <DemoOverlay>{HERO.demo}</DemoOverlay>
        </div>
      </div>
      <div className="mt-60 md:mt-100"><DayBoard /></div>
    </section>
  );
}
