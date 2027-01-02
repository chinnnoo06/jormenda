import { useState } from 'react';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { EXCEPTIONS, SIZES, SOURCE_STPS } from '@/utils/data/landing/law';

type TWhenToolProps = { id?: string };

// ¿Desde cuándo me toca? La fecha del registro obligatorio según el tamaño del centro de trabajo.
export const WhenTool = ({ id = 'cuando' }: TWhenToolProps) => {
  const [active, setActive] = useState(0);
  const size = SIZES[active];

  return (
    <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <Reveal className="flex flex-col gap-4 lg:flex-row">
        <fieldset className="flex min-w-0 flex-col gap-8 rounded-3xl bg-card p-6 lg:w-1/2 lg:p-12">
          <legend className="contents">
            <SectionTitle as="h2">¿Desde cuándo me toca?</SectionTitle>
          </legend>
          <p className="text-base text-secondary lg:text-lg">¿Cuántas personas trabajan en tu centro de trabajo?</p>
          <div className="grid grid-cols-2 gap-4">
            {SIZES.map((option, index) => (
              <label
                key={option.id}
                className={cn(
                  'flex h-14 cursor-pointer items-center justify-center rounded-3xl text-center text-base font-medium transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand lg:h-16 lg:text-lg',
                  index === active ? 'bg-main text-on-brand' : 'bg-page hover:bg-brand/10 hover:text-brand',
                )}
              >
                <input type="radio" name={`${id}-tamano`} checked={index === active} onChange={() => setActive(index)} className="sr-only" />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" className="flex min-h-96 min-w-0 flex-col justify-between gap-8 rounded-3xl bg-brand p-6 text-on-brand lg:w-1/2 lg:p-12">
          <p className="text-base text-on-brand/80 lg:text-lg">{size.voluntary ? 'Para tu tamaño, la regla es' : 'Registro electrónico obligatorio desde'}</p>
          <div key={size.id} className="flex animate-landing-pop flex-col items-start gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-5xl leading-none font-semibold tracking-tight text-balance lg:text-7xl">{size.date}</p>
              <p className="max-w-xl text-sm text-on-brand/80 lg:text-base">{size.note}</p>
            </div>
            <LinkButton href={`/empresas/${size.slug}`} variant="light">Ver qué cambia para mí</LinkButton>
          </div>
        </div>
      </Reveal>
      <p className="max-w-5xl text-sm text-secondary lg:text-base">{EXCEPTIONS} {SOURCE_STPS} Las reglas están vigentes desde el 1 de enero de 2027. Confirma tu caso en el texto oficial.</p>
    </section>
  );
};
