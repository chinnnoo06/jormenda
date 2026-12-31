import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { YearCalendar } from '@/components/landing/resources/YearCalendar';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Rows } from '@/components/landing/sections/Rows';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { CALENDAR_HOLIDAY_WORK, CALENDAR_REFORM } from '@/utils/data/landing/holidayCalendar';
import { HOLIDAYS_2027, MONTHS, WEEKDAYS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

// `/recursos/calendario-laboral-2027`
export function HolidayCalendarPage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Calendario laboral" mark="2027" text="Los siete descansos obligatorios del año y las fechas de la reforma que conviene tener a la mano." cta={['Agregar a mi calendario', '/landing/recursos/calendario-laboral-2027.ics']} />
      <section className={cn(LANDING_SHELL, 'mt-11 md:mt-20')}>
        <YearCalendar />
        <ol className={cn('mt-10 grid gap-x-10 border-t border-line lg:mt-15 lg:grid-cols-2')}>
          {HOLIDAYS_2027.map((h) => (
            <li key={h.name} data-holiday className="flex items-center gap-5 border-b border-line py-4.5 md:gap-7.5 md:py-6">
              <span className="w-15.5 shrink-0 text-[44px]/none font-semibold tracking-[-0.04em] text-brand tabular-nums md:w-20 md:text-[56px]/none">{h.day}</span>
              <span>
                <span className="block text-[20px]/[1.2] font-semibold md:text-[23px]/[1.2]">{h.name}</span>
                <span className="mt-1 block text-[16px]/[1.35] text-secondary md:text-[18px]/[1.35]">{WEEKDAYS[weekday(h.month, h.day)]} {h.day} de {MONTHS[h.month - 1].toLowerCase()}{h.why && `. ${h.why}`}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className={cn('mt-5 max-w-275 text-[15px]/[1.45] text-secondary md:text-[16px]/[1.45]')}>Artículo 74 de la Ley Federal del Trabajo. También es descanso el día que marquen las leyes electorales cuando hay elecciones ordinarias: en 2027, el primer domingo de junio cae en día 6. Confírmalo con la autoridad electoral.</p>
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
