import { Link } from 'react-router';
import { useState } from 'react';
import { H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { EXCEPTIONS, SIZES, SOURCE_STPS } from '@/utils/data/landing/law';

/** ¿Desde cuándo me toca? La fecha de obligación según el tamaño de la empresa. */
export function WhenTool() {
  const [active, setActive] = useState(0);
  const s = SIZES[active];
  return (
    <section id="cuando" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <div className="grid gap-4 md:grid-cols-2 md:gap-10">
        <fieldset className="rounded-landing-card-sm bg-card p-6 py-10 md:rounded-landing-card md:p-17.5">
          <legend className="contents"><span className={cn(H2, 'block')}>¿Desde cuándo me toca?</span></legend>
          <p className="mt-3.5 mb-7.5 text-[18px]/[1.4] font-medium text-secondary md:mb-11 md:text-[22px]/[1.4]">¿Cuántas personas trabajan contigo?</p>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {SIZES.map((z, i) => (
              <label key={z.id} className={cn('flex h-16 cursor-pointer items-center justify-center rounded-full text-center text-[17px]/[1.1] font-semibold transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-main md:h-19.5 md:text-[21px]', i === active ? 'bg-main text-on-brand' : 'bg-page hover:bg-brand/10 hover:text-brand')}>
                <input type="radio" name="tamano" checked={i === active} onChange={() => setActive(i)} className="sr-only" />
                {z.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="flex min-h-90 flex-col justify-between gap-10 rounded-landing-card-sm bg-brand p-6 py-10 text-on-brand md:min-h-135 md:rounded-landing-card md:p-17.5">
          <p className="text-[18px]/[1.4] font-medium md:text-[22px]/[1.4]">{s.id === '1' ? 'Para tu tamaño, la regla es' : 'Registro electrónico obligatorio desde'}</p>
          <div key={s.id} className="animate-landing-pop">
            <p className="text-[46px]/none font-semibold tracking-[-0.02em] text-balance md:text-[92px]/none">{s.date}</p>
            <p className="mt-5 max-w-130 text-[17px]/[1.4] md:text-[20px]/[1.4]">{s.note}</p>
            <Link to={`/empresas/${s.slug}`} className="mt-6 inline-flex h-12.5 items-center rounded-full bg-card px-6 text-[16px] font-semibold text-main transition-colors hover:bg-main hover:text-on-brand md:mt-8.5 md:h-15 md:px-8 md:text-[18px]">Ver qué cambia para mí</Link>
          </div>
        </div>
      </div>
      <p className="mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]">{EXCEPTIONS} {SOURCE_STPS} Las reglas entran en vigor el 1 de enero de 2027. Confirma tu caso en el texto oficial.</p>
    </section>
  );
}
