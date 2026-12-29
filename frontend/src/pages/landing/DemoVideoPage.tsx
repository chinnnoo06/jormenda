import { PreviewNotice } from '@/components/landing/trial/PreviewNotice';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { PILL, TABLET } from '@/components/landing/ui/styles';
import { VideoPlayer } from '@/components/landing/ui/VideoPlayer';
import { cn } from '@/utils/cn';
import { DEMO_PARTS } from '@/utils/data/landing/demo';
import { TRIAL, TRIAL_CTA } from '@/utils/data/landing/pricing';

// `/demo/video`
export function DemoVideoPage() {
  return (
    <>
      <section className="landing-shell mt-30 md:mt-50">
        <PreviewNotice>El video es provisional y tus datos no se guardaron.</PreviewNotice>
        <div className={cn('mt-30 grid items-center gap-34 md:mt-50 lg:grid-cols-[5fr_8fr] lg:gap-80', TABLET)}>
          <div>
            <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.03] font-semibold tracking-[-0.025em] md:text-[calc(6.8*var(--landing-rem))]/[1]">Tu demo <span className="text-landing-brand">está lista</span></h1>
            <p className="mt-16 text-[calc(1.8*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-22 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">Dale play. Dura menos de un minuto.</p>
            <ol className="mt-40 max-lg:hidden">
              {DEMO_PARTS.map((p, i) => (
                <li key={p.title} className="flex gap-18 border-t border-landing-line py-20">
                  <span aria-hidden="true" className="text-[calc(2*var(--landing-rem))]/[1.25] font-semibold text-landing-brand">{i + 1}</span>
                  <span><b className="block text-[calc(2*var(--landing-rem))]/[1.25] font-semibold">{p.title}</b><span className="mt-4 block text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong">{p.text}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <VideoPlayer id="demo" className="aspect-video rounded-landing-card-sm md:rounded-landing-card" />
        </div>
      </section>
      <section className="landing-shell mt-60 md:mt-120">
        <div className={cn('grid gap-16 lg:grid-cols-2 lg:gap-24', TABLET)}>
          <div className="flex flex-col items-start gap-24 rounded-landing-card-sm bg-landing-brand p-26 py-40 text-white md:rounded-landing-card md:p-60">
            <div><h2 className="text-[calc(2.8*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] md:text-[calc(4*var(--landing-rem))]/[1.08]">Pruébalo con tu equipo</h2><p className="mt-12 text-[calc(1.7*var(--landing-rem))]/[1.4] text-white/90 md:text-[calc(2*var(--landing-rem))]/[1.4]">{TRIAL.days} días con todas las funciones y sin tarjeta.</p></div>
            <SiteLink href="/empezar" className={cn(PILL, 'mt-auto bg-white px-34 text-landing-ink landing-hover:bg-landing-ink landing-hover:text-white')}>{TRIAL_CTA}</SiteLink>
          </div>
          <div className="flex flex-col items-start gap-24 rounded-landing-card-sm bg-white p-26 py-40 md:rounded-landing-card md:p-60">
            <div><h2 className="text-[calc(2.8*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] md:text-[calc(4*var(--landing-rem))]/[1.08]">¿Vemos tu caso?</h2><p className="mt-12 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(2*var(--landing-rem))]/[1.4]">Cuéntanos de tus turnos y tu gente. Agendamos una llamada corta.</p></div>
            <SiteLink href="/asesoria?motivo=llamada" className={cn(PILL, 'mt-auto bg-landing-ink px-34 text-white landing-hover:bg-landing-brand')}>Agendar una llamada</SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
