import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { BentoTile } from '@/components/landing/home/bento/BentoTile';
import { Agreement } from '@/components/landing/illustrations/Agreement';
import { ArtFit } from '@/components/landing/illustrations/ArtFit';
import { LiveFeed } from '@/components/landing/illustrations/LiveFeed';
import { OvertimeRing } from '@/components/landing/illustrations/OvertimeRing';
import { ReportSheet } from '@/components/landing/illustrations/ReportSheet';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { NO_EQUIPMENT } from '@/utils/data/landing/bento';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { staggerParent } from '@/utils/motion/reveal';

export const Bento = () => {
  return (
    <section id="razones" className="mx-auto mt-24 flex w-full max-w-[1700px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle className="max-w-4xl min-w-0">Por qué te va a gustar llevarlo con Jormenda</SectionTitle>
        <p className="max-w-3xl min-w-0 text-xl font-medium text-balance text-secondary lg:text-end lg:text-2xl">
          Hecho para ahorrarte papeleo, discusiones y dolores de cabeza. <strong className="font-medium text-main">El registro se lleva solo.</strong>
        </p>
      </Reveal>

      <Reveal variants={staggerParent()} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 lg:flex-row">
          <BentoTile className="bg-brand text-on-brand lg:w-7/12 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-2 lg:w-5/12 lg:shrink-0 lg:self-end">
              <SectionTitle size="feature" tone="light">Sabes cómo va tu equipo</SectionTitle>
              <p className="text-sm text-on-brand/80 lg:text-base">Quién ya empezó, quién está en pausa y quién terminó, sin llamarle a nadie.</p>
            </div>
            <div aria-hidden="true" className="min-w-0 flex-1 text-sm lg:text-base">
              <LiveFeed />
            </div>
          </BentoTile>

          <BentoTile className="min-h-126 justify-end text-on-brand lg:w-5/12">
            <Photo name="celular-mayor" alt="Hombre mayor consultando su celular en un sillón" sizes="(max-width: 1023px) 100vw, 42vw" />
            <span className="absolute inset-0 bg-linear-to-t from-main/80 via-main/25 to-transparent" />
            <ul aria-hidden="true" className="relative flex flex-col items-start gap-2 text-sm font-medium lg:text-base">
              {NO_EQUIPMENT.map((item) => (
                <li key={item.label} className="flex items-center gap-2 rounded-xl bg-card py-2 pr-4 pl-2 text-main">
                  <span className={cn('flex size-6 items-center justify-center rounded-full', item.kept ? 'bg-success text-on-brand' : 'bg-line')}>
                    {item.kept ? <HiOutlineCheck className="size-4" /> : <HiOutlineXMark className="size-4" />}
                  </span>
                  <span className={cn(!item.kept && 'text-secondary line-through')}>{item.label}</span>
                </li>
              ))}
            </ul>
            <div className="relative flex flex-col gap-2">
              <SectionTitle size="feature" tone="light">No compras equipo</SectionTitle>
              <p className="text-sm text-on-brand/80 lg:text-base">Se registra desde el celular que ya tienen.</p>
            </div>
          </BentoTile>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row">
          <BentoTile className="bg-main text-on-brand lg:w-1/3">
            <div aria-hidden="true" className="flex flex-1 items-center justify-center text-sm lg:text-base">
              <OvertimeRing />
            </div>
            <div className="flex flex-col gap-2">
              <SectionTitle size="feature" tone="light">Horas extra, antes de pagarlas</SectionTitle>
              <p className="text-sm text-on-brand/80 lg:text-base">{SOURCE_LFT}</p>
            </div>
          </BentoTile>

          <BentoTile className="bg-card lg:w-2/3 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-2 lg:w-5/12 lg:shrink-0 lg:self-end">
              <SectionTitle size="feature">Los dos están de acuerdo</SectionTitle>
              <p className="text-sm text-secondary lg:text-base">La hora original no se borra. El trabajador ve el cambio, el motivo, y responde.</p>
            </div>
            <div aria-hidden="true" className="@container min-w-0 flex-1 text-sm lg:text-base">
              <Agreement />
            </div>
          </BentoTile>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row">
          <BentoTile className="bg-brand text-on-brand lg:w-5/12">
            <div aria-hidden="true" className="flex flex-1 items-center justify-center py-4 text-xs lg:text-sm">
              <ReportSheet />
            </div>
            <SectionTitle size="feature" tone="light">El reporte, listo cuando te lo pidan</SectionTitle>
          </BentoTile>

          <BentoTile className="min-h-140 text-on-brand lg:w-7/12">
            <Photo name="obra-equipo" alt="Cuadrilla de obra con cascos y chalecos, reunida" sizes="(max-width: 1023px) 100vw, 58vw" />
            <span className="absolute inset-0 bg-linear-to-t from-main/80 via-main/20 to-main/10" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-6 h-1/2 lg:top-12 lg:right-12 lg:left-auto lg:w-1/2">
              <ArtFit name="totals" max="18px" />
            </div>
            <div className="relative mt-auto flex max-w-xl flex-col gap-2">
              <SectionTitle size="feature" tone="light">Toda la semana, en un lugar</SectionTitle>
              <p className="text-sm text-on-brand/80 lg:text-base">Sin hojas sueltas ni listas por mensaje. Cada jornada llega a su lugar en cuanto se registra.</p>
            </div>
          </BentoTile>
        </div>
      </Reveal>
    </section>
  );
};
