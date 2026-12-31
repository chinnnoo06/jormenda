import { Link } from 'react-router';
import { LuPlay } from 'react-icons/lu';
import { VIDEOS } from '@/utils/data/landing/videos';
import { cn } from '@/utils/cn';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

/** Franja que invita a la demo en video. */
export function VideoBanner() {
  return (
    <section className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <Link to="/demo" className="group grid overflow-hidden rounded-landing-card-sm bg-card md:grid-cols-[5fr_7fr] md:rounded-landing-card">
        <span className="flex flex-col justify-center gap-3.5 p-6.5 py-10 md:gap-5.5 md:p-15">
          <span className="text-[15px]/[1.3] font-medium text-brand md:text-[18px]/[1.3]">Demo en video</span>
          <span className="text-[28px]/[1.1] font-semibold tracking-[-0.02em] text-balance md:text-[44px]/[1.06]">Mira una jornada completa en menos de un minuto</span>
          <span className="mt-1.5 w-fit border-b-2 border-brand pb-1 text-[17px]/[1.2] font-semibold transition-colors group-hover:text-brand md:text-[19px]/[1.2]">Ver demo</span>
        </span>
        <span className="relative block aspect-video overflow-hidden">
          <img src={VIDEOS.demo.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-103" />
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-17.5 -translate-1/2 items-center justify-center rounded-full bg-card text-brand shadow-[0_10px_30px_rgba(33,26,28,0.3)] md:size-25"><LuPlay aria-hidden="true" className="ml-1 size-[38%] fill-current" /></span>
        </span>
      </Link>
    </section>
  );
}
