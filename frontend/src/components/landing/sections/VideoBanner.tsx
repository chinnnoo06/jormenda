import { LuPlay } from 'react-icons/lu';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { VIDEOS } from '@/utils/data/landing/videos';

/** Franja que invita a la demo en video. */
export function VideoBanner() {
  return (
    <section className="landing-shell mt-96 md:mt-200">
      <SiteLink href="/demo" className="group grid overflow-hidden rounded-landing-card-sm bg-white md:grid-cols-[5fr_7fr] md:rounded-landing-card">
        <span className="flex flex-col justify-center gap-14 p-26 py-40 md:gap-22 md:p-60">
          <span className="text-[calc(1.5*var(--landing-rem))]/[1.3] font-medium text-landing-brand md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Demo en video</span>
          <span className="text-[calc(2.8*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] text-balance md:text-[calc(4.4*var(--landing-rem))]/[1.06]">Mira una jornada completa en menos de un minuto</span>
          <span className="mt-6 w-fit border-b-2 border-landing-brand pb-4 text-[calc(1.7*var(--landing-rem))]/[1.2] font-semibold transition-colors group-landing-hover:text-landing-brand md:text-[calc(1.9*var(--landing-rem))]/[1.2]">Ver demo</span>
        </span>
        <span className="relative block aspect-video overflow-hidden">
          <img src={VIDEOS.demo.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-landing-hover:scale-103" />
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-70 -translate-1/2 items-center justify-center rounded-full bg-white text-landing-brand shadow-[0_calc(1*var(--landing-rem))_calc(3*var(--landing-rem))_rgba(33,26,28,0.3)] md:size-100"><LuPlay aria-hidden="true" className="ml-4 size-[38%] fill-current" /></span>
        </span>
      </SiteLink>
    </section>
  );
}
