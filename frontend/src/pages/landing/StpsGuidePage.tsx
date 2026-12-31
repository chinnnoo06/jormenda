import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { STPS_DATA, STPS_EXEMPT, STPS_FAQ, STPS_ROWS } from '@/utils/data/landing/stpsGuide';

// `/recursos/guia-stps`
export function StpsGuidePage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Las reglas de la STPS," mark="explicadas" text="El 16 de diciembre de 2026 se publicaron las reglas del registro electrónico de la jornada. Esto es lo que piden, en palabras sencillas." cta={['Ver los datos que pide', '#datos']} more={['¿Quién queda fuera?', '#excepciones']} />
      <WhenTool />
      <section id="datos" className={cn(LANDING_SHELL, 'mt-24 scroll-mt-22.5 md:mt-50')}>
        <h2 className={cn(H2, 'mb-9 md:mb-15')}>Qué datos lleva el registro</h2>
        <div className={cn('grid gap-4 lg:grid-cols-3 lg:gap-6')}>
          {STPS_DATA.map(([title, items], i) => (
            <div key={title} className={cn('rounded-landing-card-sm p-6.5 md:rounded-landing-card md:p-11', i ? 'bg-card' : 'bg-brand text-on-brand')}>
              <h3 className="text-[24px]/[1.15] font-semibold md:text-[30px]/[1.15]">{title}</h3>
              <ul className="mt-5.5 text-[17px]/[1.35] md:mt-8.5 md:text-[20px]/[1.35]">
                {items.map((t) => <li key={t} className={cn('border-t py-3.5 md:py-4.25', i ? 'border-line' : 'border-on-brand/30')}>{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]">Disposición Cuarta.</p>
      </section>
      <Rows
        id="sistema"
        title="Qué debe tener el sistema"
        text="Cada empresa elige el suyo. No se exige una marca ni un aparato, pero sí esto."
        items={STPS_ROWS}
        note="Disposiciones Séptima y Novena."
      />
      <Split photo="celular-pareja" alt="Dos personas revisando juntas un celular" art="correction" title="El trabajador puede revisar sus horas" text="Tiene derecho a consultar sus registros y a pedir que se aclare o corrija un error." points={['Puede pedirlo dentro de los 15 días siguientes al registro', 'La empresa debe capacitar a todos para usar el sistema', 'Los contratos se adecuan para incluir el registro']} cta={['Descargar un acuerdo modelo', '/recursos/acuerdo-de-registro']} />
      <section id="excepciones" className={cn(LANDING_SHELL, 'mt-24 scroll-mt-22.5 md:mt-50')}>
        <div className={cn('grid gap-7.5 rounded-landing-card-sm bg-main p-6.5 py-11 text-on-brand md:rounded-landing-card md:p-17.5 lg:grid-cols-[5fr_8fr] lg:gap-20')}>
          <div>
            <h2 className="text-[28px]/[1.1] font-semibold tracking-[-0.02em] md:text-[48px]/[1.06]">Quién queda fuera</h2>
            <p className="mt-4 text-[17px]/[1.45] text-on-brand/80 md:mt-6 md:text-[20px]/[1.45]">Estas actividades pueden llevarlo de forma voluntaria. Los límites de jornada, los descansos y las horas extra les siguen aplicando.</p>
          </div>
          <ul className="gap-x-10 text-[17px]/[1.3] sm:columns-2 md:text-[19px]/[1.3]">
            {STPS_EXEMPT.map((t) => <li key={t} className="break-inside-avoid border-t border-on-brand/20 py-3.5 md:py-4.5">{t}</li>)}
          </ul>
        </div>
        <p className="mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]">Disposición Quinta, en resumen. Revisa el texto oficial para tu actividad.</p>
      </section>
      <Lit>Los registros se guardan al menos el último año y uno más después de que termina la relación laboral.</Lit>
      <Faq
        title="Dudas sobre las reglas"
        items={STPS_FAQ}
      />
      <p className={cn(LANDING_SHELL, 'mt-12.5 text-[14px]/[1.5] text-secondary md:text-[16px]')}>Fuente: disposiciones de carácter general de la STPS sobre el Registro Electrónico de la Jornada Laboral, DOF, 16 de diciembre de 2026. Es un resumen y no sustituye el texto oficial ni la asesoría de un abogado.</p>
      <ResourceCards skip="/recursos/guia-stps" title="Más recursos" />
      <CtaBreaker title={['Prepárate con tiempo.', 'Empieza con Jormenda']} />
    </>
  );
}
