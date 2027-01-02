import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { HOLIDAYS_2027, MONTHS, WEEKDAYS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

// Los descansos obligatorios de 2027 en texto: el día grande y abajo la fecha completa (y por qué se recorre, si aplica).
export const HolidayList = () => (
  <section id="festivos" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader
      layout="split"
      title="Los siete descansos obligatorios"
      text={
        <>
          Tres se recorren a un lunes. <strong>Ese día se descansa con salario completo.</strong>
        </>
      }
    />
    <Reveal>
      <ol className="grid gap-x-8 border-t border-line lg:grid-cols-2">
        {HOLIDAYS_2027.map((holiday) => (
          <li key={holiday.name} className="flex items-center gap-6 border-b border-line py-6">
            <span className="w-16 shrink-0 text-5xl font-semibold tracking-tight text-brand tabular-nums lg:w-20 lg:text-6xl">{holiday.day}</span>
            <span className="flex flex-col gap-1">
              <span className="text-xl font-semibold lg:text-2xl">{holiday.name}</span>
              <span className="text-sm text-secondary lg:text-base">
                {WEEKDAYS[weekday(holiday.month, holiday.day)]} {holiday.day} de {MONTHS[holiday.month - 1].toLowerCase()}
                {holiday.why && `. ${holiday.why}`}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </Reveal>
    <p className="text-sm text-secondary lg:text-base">
      Artículo 74 de la Ley Federal del Trabajo. También es descanso el día de las elecciones ordinarias que marquen las leyes electorales: en 2027, el domingo 6 de junio. Confírmalo con la autoridad electoral de tu estado.
    </p>
  </section>
);
