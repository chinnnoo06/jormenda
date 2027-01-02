import { HiPlay } from 'react-icons/hi2';
import { Link } from 'react-router';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { DEMO_VIDEO } from '@/utils/data/landing/videos';
import { fadeUpScale } from '@/utils/motion/reveal';

type TVideoBannerProps = { id?: string };

// Franja que invita a la demo en video: toda la tarjeta es el enlace. Lado a lado solo desde xl: antes, el título era más alto
// que la portada y la recortaba.
export const VideoBanner = ({ id = 'demo' }: TVideoBannerProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <Reveal variants={fadeUpScale}>
      <Link to="/demo" className="group flex flex-col overflow-hidden rounded-3xl bg-card xl:flex-row">
        <span className="flex min-w-0 flex-col justify-center gap-4 p-6 lg:p-12 xl:w-5/12">
          <span className="text-sm font-medium text-brand lg:text-base">Demo en video</span>
          <SectionTitle as="h2">Mira una jornada completa en menos de un minuto</SectionTitle>
          <span className="w-fit border-b-2 border-brand pb-1 text-base font-medium transition-colors duration-300 group-hover:text-brand lg:text-lg">Ver demo</span>
        </span>
        <span className="relative block aspect-video min-w-0 overflow-hidden xl:w-7/12">
          <img src={DEMO_VIDEO.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-card text-brand shadow-md lg:size-24">
            <HiPlay className="ml-1 size-6 lg:size-10" />
          </span>
        </span>
      </Link>
    </Reveal>
  </section>
);
