import { LuCheck, LuX } from 'react-icons/lu';
import { ArtFit } from '@/components/landing/art/ArtFit';
import { Agreement } from '@/components/landing/home/Agreement';
import { BentoTile } from '@/components/landing/home/BentoTile';
import { LiveFeed } from '@/components/landing/home/LiveFeed';
import { OvertimeRing } from '@/components/landing/home/OvertimeRing';
import { ReportSheet } from '@/components/landing/home/ReportSheet';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { cn } from '@/utils/cn';
import { SOURCE_LFT } from '@/utils/data/landing/law';

const TITLE = 'text-[calc(2.8*var(--landing-rem))]/[1.08] font-semibold tracking-[-0.02em] text-balance md:text-[calc(4.4*var(--landing-rem))]/[1.04]';

const TEXT = 'mt-12 text-[calc(1.6*var(--landing-rem))]/[1.4] md:mt-18 md:text-[calc(2*var(--landing-rem))]/[1.4]';

/** Mosaico de razones: cada pieza enseña el producto haciendo lo que dice. */
export function Bento() {
  return (
    <section id="razones" className="landing-shell mt-96 md:mt-200">
      <div className="mb-34 grid gap-16 md:mb-70 md:grid-cols-12 md:items-end md:gap-40">
        <h2 className="text-[calc(2.8*var(--landing-rem))]/[1.14] font-semibold tracking-[-0.02em] md:col-span-7 md:text-[calc(5.2*var(--landing-rem))]/[1.08]">Por qué te va a gustar <br />llevarlo con Jormenda</h2>
        <p className="text-[calc(1.8*var(--landing-rem))]/[1.35] font-medium text-landing-mute-strong md:col-span-5 md:text-[calc(2.4*var(--landing-rem))]/[1.33]">Hecho para ahorrarte papeleo, discusiones y dolores de cabeza. <strong className="font-medium text-landing-ink">El registro se lleva solo.</strong></p>
      </div>
      <div className="grid gap-16 md:grid-cols-6 md:gap-24 md:max-lg:[zoom:1.35] lg:grid-cols-12">
        <BentoTile className="bg-landing-brand text-white md:col-span-6 lg:col-span-7 lg:flex-row lg:items-center lg:gap-50">
          <div className="lg:w-[38%] lg:shrink-0 lg:self-end"><h3 className={TITLE}>Sabes cómo va tu equipo</h3><p className={cn(TEXT, 'text-white/90')}>Quién ya empezó, quién está en pausa y quién terminó, sin llamarle a nadie.</p></div>
          <div aria-hidden="true" className="min-w-0 flex-1 text-[calc(1.4*var(--landing-rem))] md:text-[calc(1.75*var(--landing-rem))]"><LiveFeed /></div>
        </BentoTile>

        <BentoTile className="min-h-500 justify-end text-white md:col-span-3 lg:col-span-5">
          <Photo name="celular-mayor" alt="Hombre mayor consultando su celular en un sillón" sizes="(max-width: 767px) 100vw, 45vw" />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />
          <ul aria-hidden="true" className="relative flex flex-col items-start gap-8 text-[calc(1.4*var(--landing-rem))] font-semibold md:gap-12 md:text-[calc(1.7*var(--landing-rem))]">
            {['Checador en la pared', 'Instalación', 'El celular de cada quien'].map((t, i) => (
              <li key={t} className="flex items-center gap-10 rounded-full bg-white py-7 pr-18 pl-7 text-landing-ink">
                <span className={cn('flex size-26 items-center justify-center rounded-full', i < 2 ? 'bg-landing-line' : 'bg-landing-ok text-white')}>{i < 2 ? <LuX aria-hidden="true" className="size-15" strokeWidth={2.6} /> : <LuCheck aria-hidden="true" className="size-15" strokeWidth={3} />}</span>
                <span className={i < 2 ? 'text-landing-mute-strong line-through' : ''}>{t}</span>
              </li>
            ))}
          </ul>
          <div className="relative"><h3 className={TITLE}>No compras equipo</h3><p className={cn(TEXT, 'text-white/90')}>Se registra desde el celular que ya tienen.</p></div>
        </BentoTile>

        <BentoTile className="bg-landing-ink text-white md:col-span-3 lg:col-span-4">
          <div aria-hidden="true" className="flex flex-1 items-center justify-center text-[calc(1.5*var(--landing-rem))] md:text-[calc(1.75*var(--landing-rem))]"><OvertimeRing /></div>
          <div><h3 className={TITLE}>Horas extra, antes de pagarlas</h3><p className="mt-14 text-[calc(1.3*var(--landing-rem))]/[1.4] text-white/75 md:text-[calc(1.5*var(--landing-rem))]/[1.4]">{SOURCE_LFT}</p></div>
        </BentoTile>

        <BentoTile className="bg-white md:col-span-6 lg:col-span-8 lg:flex-row lg:items-center lg:gap-50">
          <div className="lg:w-[36%] lg:shrink-0 lg:self-end"><h3 className={TITLE}>Los dos están de acuerdo</h3><p className={cn(TEXT, 'text-landing-mute-strong')}>La hora original no se borra. El trabajador ve el cambio, el motivo, y responde.</p></div>
          <div aria-hidden="true" className="min-w-0 flex-1 text-[calc(1.4*var(--landing-rem))] [container-type:inline-size] md:text-[calc(1.75*var(--landing-rem))]"><Agreement /></div>
        </BentoTile>

        <BentoTile className="bg-landing-sun md:col-span-3 lg:col-span-5">
          <div aria-hidden="true" className="flex flex-1 items-center justify-center py-16 text-[min(calc(1.3*var(--landing-rem)),3.3vw)] md:text-[calc(1.5*var(--landing-rem))]"><ReportSheet /></div>
          <h3 className={TITLE}>El reporte, listo cuando te lo pidan</h3>
        </BentoTile>

        <BentoTile className="min-h-560 text-white md:col-span-3 lg:col-span-7">
          <Photo name="obra-equipo" alt="Cuadrilla de obra con cascos y chalecos, reunida" sizes="(max-width: 767px) 100vw, 60vw" />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/10" />
          <ScrollVar className="pointer-events-none absolute inset-x-16 top-16 h-[54%] md:inset-x-30 md:top-30 lg:right-34 lg:left-auto lg:w-[54%]"><ArtFit name="totals" max="calc(1.8*var(--landing-rem))" /></ScrollVar>
          <div className="relative mt-auto"><h3 className={TITLE}>Toda la semana, en un lugar</h3><p className={cn(TEXT, 'max-w-560 text-white/90')}>Sin hojas sueltas ni listas por mensaje. Cada jornada llega a su lugar en cuanto se registra.</p></div>
        </BentoTile>
      </div>
    </section>
  );
}
