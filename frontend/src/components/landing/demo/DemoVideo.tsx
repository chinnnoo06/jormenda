import { LANDING_SHELL } from '@/components/landing/ui/styles';
import { VideoPlayer } from '@/components/landing/ui/VideoPlayer';
import { cn } from '@/utils/cn';
import { DEMO_PARTS } from '@/utils/data/landing/demo';

export const DemoVideo = () => {
  return (
    <section className={cn(LANDING_SHELL, 'mt-7.5 md:mt-12.5')}>
      <div className="grid items-center gap-8.5 lg:grid-cols-[5fr_8fr] lg:gap-20">
        <div>
          <h1 className="text-[length:min(46px,12vw)]/[1.03] font-semibold tracking-[-0.025em] md:text-[68px]/[1]">Mira Jormenda <span className="text-brand">por dentro</span></h1>
          <p className="mt-4 text-[18px]/[1.4] text-secondary md:mt-5.5 md:text-[21px]/[1.4]">Una jornada completa: cómo la registra tu gente, cómo se corrige y cómo queda el reporte. Dura menos de un minuto.</p>
          <ol className="mt-10 max-lg:hidden">
            {DEMO_PARTS.map((p, i) => (
              <li key={p.title} className="flex gap-4.5 border-t border-line py-5">
                <span aria-hidden="true" className="text-[20px]/[1.25] font-semibold text-brand">{i + 1}</span>
                <span><b className="block text-[20px]/[1.25] font-semibold">{p.title}</b><span className="mt-1 block text-[17px]/[1.4] text-secondary">{p.text}</span></span>
              </li>
            ))}
          </ol>
        </div>
        <VideoPlayer id="demo" className="aspect-video rounded-landing-card-sm md:rounded-landing-card" />
      </div>
    </section>
  );
};
