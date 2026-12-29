import { CtaBreaker } from '@/components/landing/home/CtaBreaker';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Lit } from '@/components/landing/sections/Lit';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { H2, LEAD } from '@/components/landing/ui/styles';
import { UnderlineLink } from '@/components/landing/ui/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT, SOURCE_STPS, WEEK } from '@/utils/data/landing/law';
import { LAW_DUTIES } from '@/utils/data/landing/lawPage';

const NOTE = 'mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]';

// `/ley`
export function LawPage() {
  return (
    <>
      <CenterHero eyebrow="La ley" title="La reforma laboral," mark="sin jerga" text="La Ley Federal del Trabajo ahora pide registrar la jornada de forma electrónica. Esto es lo que cambia, cuándo y para quién." cta={['Ver mi fecha', '#cuando']} more={['Sirve como prueba', '/sirve-como-prueba']} />
      <WhenTool />
      <section id="pide" className="landing-shell mt-96 md:mt-200">
        <h2 className={cn(H2, 'mb-40 md:mb-70')}>Qué pide la ley</h2>
        <ul className="grid gap-16 md:grid-cols-3 md:gap-40">
          {LAW_DUTIES.map(([title, text], i) => (
            <li key={title} className="flex min-h-260 flex-col justify-between gap-40 rounded-landing-card-sm bg-white p-26 md:min-h-420 md:rounded-landing-card md:p-44">
              <span aria-hidden="true" className="text-[calc(5*var(--landing-rem))]/none font-semibold tracking-[-0.03em] text-landing-brand md:text-[calc(7.2*var(--landing-rem))]/none">{i + 1}</span>
              <div>
                <h3 className="text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.8*var(--landing-rem))]/[1.2]">{title}</h3>
                <p className="mt-10 text-[calc(1.6*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.8*var(--landing-rem))]/[1.45]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={NOTE}>Artículo 132, fracción XXXIV, de la Ley Federal del Trabajo. {SOURCE_LFT} {SOURCE_STPS} <UnderlineLink href="/recursos/guia-stps">Leer la guía completa</UnderlineLink></p>
      </section>
      <section id="jornada" className="landing-shell mt-96 md:mt-200">
        <h2 className={H2}>La semana baja a 40 horas</h2>
        <p className={cn(LEAD, 'mt-18 mb-40 md:mb-70')}>El máximo se reduce dos horas por año entre 2027 y 2030.</p>
        <ol className="flex h-380 items-end gap-8 md:h-640 md:gap-24">
          {WEEK.map((w, i) => (
            <li key={w.year} style={{ height: `${100 - i * 12}%` }} className={cn('flex flex-1 flex-col justify-between rounded-landing-card-sm p-10 md:rounded-landing-card md:p-34', i === WEEK.length - 1 ? 'bg-landing-brand text-white' : 'bg-white')}>
              <span className="text-[calc(1.4*var(--landing-rem))]/none font-semibold md:text-[calc(2.4*var(--landing-rem))]/none">{w.year}</span>
              <span>
                <span className="block text-[calc(3.2*var(--landing-rem))]/none font-semibold tracking-[-0.03em] md:text-[calc(9*var(--landing-rem))]/none">{w.hours}<span className="text-[0.45em]"> h</span></span>
                <span className="mt-10 block text-[calc(1.2*var(--landing-rem))]/[1.3] md:text-[calc(1.7*var(--landing-rem))]/[1.3]">Hasta {w.extra} h extra</span>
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
          <span className="text-[calc(1.7*var(--landing-rem))] text-white/80 md:text-[calc(2.1*var(--landing-rem))]">De 250 a 5,000 UMA</span>
          <span className="mt-12 block text-[calc(4*var(--landing-rem))]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.6*var(--landing-rem))]/[1.02]">$29,327.50<br />a $586,550.00</span>
        </p>
      </DarkBanner>
      <CtaBreaker title={['Prepárate con tiempo.', 'Empieza con Jormenda']} />
    </>
  );
}
