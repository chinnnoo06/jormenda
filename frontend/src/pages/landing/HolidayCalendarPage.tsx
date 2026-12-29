import { CtaBreaker } from '@/components/landing/home/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { YearCalendar } from '@/components/landing/resources/YearCalendar';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Rows } from '@/components/landing/sections/Rows';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { CALENDAR_HOLIDAY_WORK, CALENDAR_REFORM } from '@/utils/data/landing/holidayCalendar';
import { HOLIDAYS_2027, MONTHS, WEEKDAYS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

// `/recursos/calendario-laboral-2027`
export function HolidayCalendarPage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Calendario laboral" mark="2027" text="Los siete descansos obligatorios del año y las fechas de la reforma que conviene tener a la mano." cta={['Agregar a mi calendario', '/landing/recursos/calendario-laboral-2027.ics']} />
      <section className="landing-shell mt-44 md:mt-80">
        <YearCalendar />
        <ol className={cn('mt-40 grid gap-x-40 border-t border-landing-line lg:mt-60 lg:grid-cols-2', TABLET)}>
          {HOLIDAYS_2027.map((h) => (
            <li key={h.name} data-holiday className="flex items-center gap-20 border-b border-landing-line py-18 md:gap-30 md:py-24">
              <span className="w-62 shrink-0 text-[calc(4.4*var(--landing-rem))]/none font-semibold tracking-[-0.04em] text-landing-brand tabular-nums md:w-80 md:text-[calc(5.6*var(--landing-rem))]/none">{h.day}</span>
              <span>
                <span className="block text-[calc(2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.3*var(--landing-rem))]/[1.2]">{h.name}</span>
                <span className="mt-4 block text-[calc(1.6*var(--landing-rem))]/[1.35] text-landing-mute-strong md:text-[calc(1.8*var(--landing-rem))]/[1.35]">{WEEKDAYS[weekday(h.month, h.day)]} {h.day} de {MONTHS[h.month - 1].toLowerCase()}{h.why && `. ${h.why}`}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className={cn('mt-20 max-w-1100 text-[calc(1.5*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]/[1.45]', TABLET)}>Artículo 74 de la Ley Federal del Trabajo. También es descanso el día que marquen las leyes electorales cuando hay elecciones ordinarias: en 2027, el primer domingo de junio cae en día 6. Confírmalo con la autoridad electoral.</p>
      </section>
      <Rows
        title="Fechas de la reforma"
        items={CALENDAR_REFORM}
      />
      <Rows
        title="Si alguien trabaja en un día festivo"
        items={CALENDAR_HOLIDAY_WORK}
        note="Artículo 75 de la Ley Federal del Trabajo."
      />
      <ResourceCards skip="/recursos/calendario-laboral-2027" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
