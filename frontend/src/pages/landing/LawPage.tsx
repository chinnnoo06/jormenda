import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Lit } from '@/components/landing/sections/Lit';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT, SOURCE_STPS, WEEK } from '@/utils/data/landing/law';
import { LAW_DUTIES } from '@/utils/data/landing/lawPage';

const NOTE = 'mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]';

// `/ley`
export function LawPage() {
  return (
    <>
      <CenterHero eyebrow="La ley" title="La reforma laboral," mark="sin jerga" text="La Ley Federal del Trabajo ahora pide registrar la jornada de forma electrónica. Esto es lo que cambia, cuándo y para quién." cta={['Ver mi fecha', '#cuando']} more={['Sirve como prueba', '/sirve-como-prueba']} />
      <WhenTool />
      <section id="pide" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
        <h2 className={cn(H2, 'mb-10 md:mb-17.5')}>Qué pide la ley</h2>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-10">
          {LAW_DUTIES.map(([title, text], i) => (
            <li key={title} className="flex min-h-65 flex-col justify-between gap-10 rounded-landing-card-sm bg-card p-6.5 md:min-h-105 md:rounded-landing-card md:p-11">
              <span aria-hidden="true" className="text-[50px]/none font-semibold tracking-[-0.03em] text-brand md:text-[72px]/none">{i + 1}</span>
              <div>
                <h3 className="text-[22px]/[1.2] font-semibold md:text-[28px]/[1.2]">{title}</h3>
                <p className="mt-2.5 text-[16px]/[1.45] text-secondary md:text-[18px]/[1.45]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={NOTE}>Artículo 132, fracción XXXIV, de la Ley Federal del Trabajo. {SOURCE_LFT} {SOURCE_STPS} <UnderlineLink href="/recursos/guia-stps">Leer la guía completa</UnderlineLink></p>
      </section>
      <section id="jornada" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
        <h2 className={H2}>La semana baja a 40 horas</h2>
        <p className={cn(LEAD, 'mt-4.5 mb-10 md:mb-17.5')}>El máximo se reduce dos horas por año entre 2027 y 2030.</p>
        <ol className="flex h-95 items-end gap-2 md:h-160 md:gap-6">
          {WEEK.map((w, i) => (
            <li key={w.year} style={{ height: `${100 - i * 12}%` }} className={cn('flex flex-1 flex-col justify-between rounded-landing-card-sm p-2.5 md:rounded-landing-card md:p-8.5', i === WEEK.length - 1 ? 'bg-brand text-on-brand' : 'bg-card')}>
              <span className="text-[14px]/none font-semibold md:text-[24px]/none">{w.year}</span>
              <span>
                <span className="block text-[32px]/none font-semibold tracking-[-0.03em] md:text-[90px]/none">{w.hours}<span className="text-[0.45em]"> h</span></span>
                <span className="mt-2.5 block text-[12px]/[1.3] md:text-[17px]/[1.3]">Hasta {w.extra} h extra</span>
              </span>
            </li>
          ))}
        </ol>
        <p className={NOTE}>Horas por semana. {SOURCE_LFT} Transitorios segundo y cuarto. <UnderlineLink href="/horas-extra">Cuánto te cuesta en horas extra</UnderlineLink></p>
      </section>
      <Lit>Prueba plena es la que vale por sí misma, sin necesitar otras que la respalden.</Lit>
      <Split id="prueba" photo="entrega" alt="Dos personas confirmando una entrega en una tableta" art="deal" title="No basta con guardar horas" text="El registro electrónico hace prueba plena si se acredita que lo acordaron la persona trabajadora y la empleadora. Hay que poder mostrar que los dos aceptaron cómo se registran." cta={['Así lo resuelve Jormenda', '/sirve-como-prueba']} />
      <DarkBanner id="multa" title="La multa, con la cuenta hecha" text="Es un rango para el patrón obligado que no lleve el registro. La autoridad decide el monto." note={`Artículo 994, fracción IV Bis, de la Ley Federal del Trabajo. ${SOURCE_LFT} Cuenta: 250 y 5,000 veces la UMA diaria de $117.31 (INEGI), vigente desde el 1 de febrero de 2026. La UMA cambia cada febrero, así que la cifra en pesos también cambiará en 2027.`}>
        <p>
          <span className="text-[17px] text-on-brand/80 md:text-[21px]">De 250 a 5,000 UMA</span>
          <span className="mt-3 block text-[40px]/[1.05] font-semibold tracking-[-0.02em] md:text-[76px]/[1.02]">$29,327.50<br />a $586,550.00</span>
        </p>
      </DarkBanner>
      <CtaBreaker title={['Prepárate con tiempo.', 'Empieza con Jormenda']} />
    </>
  );
}
