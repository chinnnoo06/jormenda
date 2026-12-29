import { CtaBreaker } from '@/components/landing/home/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { H2, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { STPS_DATA, STPS_EXEMPT, STPS_FAQ, STPS_ROWS } from '@/utils/data/landing/stpsGuide';

// `/recursos/guia-stps`
export function StpsGuidePage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Las reglas de la STPS," mark="explicadas" text="El 16 de diciembre de 2026 se publicaron las reglas del registro electrónico de la jornada. Esto es lo que piden, en palabras sencillas." cta={['Ver los datos que pide', '#datos']} more={['¿Quién queda fuera?', '#excepciones']} />
      <WhenTool />
      <section id="datos" className="landing-shell mt-96 scroll-mt-90 md:mt-200">
        <h2 className={cn(H2, 'mb-36 md:mb-60')}>Qué datos lleva el registro</h2>
        <div className={cn('grid gap-16 lg:grid-cols-3 lg:gap-24', TABLET)}>
          {STPS_DATA.map(([title, items], i) => (
            <div key={title} className={cn('rounded-landing-card-sm p-26 md:rounded-landing-card md:p-44', i ? 'bg-white' : 'bg-landing-brand text-white')}>
              <h3 className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold md:text-[calc(3*var(--landing-rem))]/[1.15]">{title}</h3>
              <ul className="mt-22 text-[calc(1.7*var(--landing-rem))]/[1.35] md:mt-34 md:text-[calc(2*var(--landing-rem))]/[1.35]">
                {items.map((t) => <li key={t} className={cn('border-t py-14 md:py-17', i ? 'border-landing-line' : 'border-white/30')}>{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">Disposición Cuarta.</p>
      </section>
      <Rows
        id="sistema"
        title="Qué debe tener el sistema"
        text="Cada empresa elige el suyo. No se exige una marca ni un aparato, pero sí esto."
        items={STPS_ROWS}
        note="Disposiciones Séptima y Novena."
      />
      <Split photo="celular-pareja" alt="Dos personas revisando juntas un celular" art="correction" title="El trabajador puede revisar sus horas" text="Tiene derecho a consultar sus registros y a pedir que se aclare o corrija un error." points={['Puede pedirlo dentro de los 15 días siguientes al registro', 'La empresa debe capacitar a todos para usar el sistema', 'Los contratos se adecuan para incluir el registro']} cta={['Descargar un acuerdo modelo', '/recursos/acuerdo-de-registro']} />
      <section id="excepciones" className="landing-shell mt-96 scroll-mt-90 md:mt-200">
        <div className={cn('grid gap-30 rounded-landing-card-sm bg-landing-ink p-26 py-44 text-white md:rounded-landing-card md:p-70 lg:grid-cols-[5fr_8fr] lg:gap-80', TABLET)}>
          <div>
            <h2 className="text-[calc(2.8*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] md:text-[calc(4.8*var(--landing-rem))]/[1.06]">Quién queda fuera</h2>
            <p className="mt-16 text-[calc(1.7*var(--landing-rem))]/[1.45] text-white/80 md:mt-24 md:text-[calc(2*var(--landing-rem))]/[1.45]">Estas actividades pueden llevarlo de forma voluntaria. Los límites de jornada, los descansos y las horas extra les siguen aplicando.</p>
          </div>
          <ul className="gap-x-40 text-[calc(1.7*var(--landing-rem))]/[1.3] sm:columns-2 md:text-[calc(1.9*var(--landing-rem))]/[1.3]">
            {STPS_EXEMPT.map((t) => <li key={t} className="break-inside-avoid border-t border-white/20 py-14 md:py-18">{t}</li>)}
          </ul>
        </div>
        <p className="mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">Disposición Quinta, en resumen. Revisa el texto oficial para tu actividad.</p>
      </section>
      <Lit>Los registros se guardan al menos el último año y uno más después de que termina la relación laboral.</Lit>
      <Faq
        title="Dudas sobre las reglas"
        items={STPS_FAQ}
      />
      <p className="landing-shell mt-50 text-[calc(1.4*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]">Fuente: disposiciones de carácter general de la STPS sobre el Registro Electrónico de la Jornada Laboral, DOF, 16 de diciembre de 2026. Es un resumen y no sustituye el texto oficial ni la asesoría de un abogado.</p>
      <ResourceCards skip="/recursos/guia-stps" title="Más recursos" />
      <CtaBreaker title={['Prepárate con tiempo.', 'Empieza con Jormenda']} />
    </>
  );
}
