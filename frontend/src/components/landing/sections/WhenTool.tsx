import { useState } from 'react';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { H2 } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { EXCEPTIONS, SIZES, SOURCE_STPS } from '@/utils/data/landing/law';

/** ¿Desde cuándo me toca? La fecha de obligación según el tamaño de la empresa. */
export function WhenTool() {
  const [active, setActive] = useState(0);
  const s = SIZES[active];
  return (
    <section id="cuando" className="landing-shell mt-96 md:mt-200">
      <div className="grid gap-16 md:grid-cols-2 md:gap-40">
        <fieldset className="rounded-landing-card-sm bg-white p-24 py-40 md:rounded-landing-card md:p-70">
          <legend className="contents"><span className={cn(H2, 'block')}>¿Desde cuándo me toca?</span></legend>
          <p className="mt-14 mb-30 text-[calc(1.8*var(--landing-rem))]/[1.4] font-medium text-landing-mute-strong md:mb-44 md:text-[calc(2.2*var(--landing-rem))]/[1.4]">¿Cuántas personas trabajan contigo?</p>
          <div className="grid grid-cols-2 gap-12 md:gap-16">
            {SIZES.map((z, i) => (
              <label key={z.id} className={cn('flex h-64 cursor-pointer items-center justify-center rounded-full text-center text-[calc(1.7*var(--landing-rem))]/[1.1] font-semibold transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-landing-ink md:h-78 md:text-[calc(2.1*var(--landing-rem))]', i === active ? 'bg-landing-ink text-white' : 'bg-landing-canvas landing-hover:bg-landing-tint landing-hover:text-landing-brand')}>
                <input type="radio" name="tamano" checked={i === active} onChange={() => setActive(i)} className="sr-only" />
                {z.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="flex min-h-360 flex-col justify-between gap-40 rounded-landing-card-sm bg-landing-brand p-24 py-40 text-white md:min-h-540 md:rounded-landing-card md:p-70">
          <p className="text-[calc(1.8*var(--landing-rem))]/[1.4] font-medium md:text-[calc(2.2*var(--landing-rem))]/[1.4]">{s.id === '1' ? 'Para tu tamaño, la regla es' : 'Registro electrónico obligatorio desde'}</p>
          <div key={s.id} className="animate-landing-pop">
            <p className="text-[calc(4.6*var(--landing-rem))]/none font-semibold tracking-[-0.02em] text-balance md:text-[calc(9.2*var(--landing-rem))]/none">{s.date}</p>
            <p className="mt-20 max-w-520 text-[calc(1.7*var(--landing-rem))]/[1.4] md:text-[calc(2*var(--landing-rem))]/[1.4]">{s.note}</p>
            <SiteLink href={`/empresas/${s.slug}`} className="mt-24 inline-flex h-50 items-center rounded-full bg-white px-24 text-[calc(1.6*var(--landing-rem))] font-semibold text-landing-ink transition-colors landing-hover:bg-landing-ink landing-hover:text-white md:mt-34 md:h-60 md:px-32 md:text-[calc(1.8*var(--landing-rem))]">Ver qué cambia para mí</SiteLink>
          </div>
        </div>
      </div>
      <p className="mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">{EXCEPTIONS} {SOURCE_STPS} Las reglas entran en vigor el 1 de enero de 2027. Confirma tu caso en el texto oficial.</p>
    </section>
  );
}
