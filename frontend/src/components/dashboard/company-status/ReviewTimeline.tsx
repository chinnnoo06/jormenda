import { HiOutlineCheck, HiOutlineClock, HiOutlineRocketLaunch } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

const STEPS = [
  { icon: HiOutlineCheck, title: 'Registro enviado', detail: 'Recibimos los datos de tu empresa.', state: 'done' },
  { icon: HiOutlineClock, title: 'Revisión de datos', detail: 'Revisamos tu RFC y la información de tu empresa. Suele tardar menos de un día hábil.', state: 'current' },
  { icon: HiOutlineRocketLaunch, title: 'Lista para operar', detail: 'Das de alta a tu gente y empiezan a registrar desde su celular.', state: 'next' },
] as const;

const DOT = {
  done: 'bg-success text-on-brand',
  current: 'border-2 border-brand bg-card text-brand',
  next: 'border border-line bg-surface text-secondary',
} as const;

export const ReviewTimeline = () => (
  <ol className="flex flex-col">
    {STEPS.map(({ icon: Icon, title, detail, state }, index) => (
      <li key={title} className="relative flex gap-4 pb-4 last:pb-0">
        {index < STEPS.length - 1 && (
          <span aria-hidden className={cn('absolute top-10 bottom-0 left-4 w-px -translate-x-1/2 lg:top-12 lg:left-5', state === 'done' ? 'bg-success' : 'bg-line')} />
        )}
        <span className={cn('grid size-8 shrink-0 place-items-center rounded-full lg:size-10', DOT[state])}>
          <Icon className="size-4 lg:size-4.5" aria-hidden />
        </span>
        <div className="flex flex-col gap-1 pt-2">
          <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-main lg:text-sm">
            {title}
            {state === 'current' && <span className="text-xs text-brand lg:text-sm">· Ahora</span>}
          </p>
          <p className="text-xs leading-relaxed text-secondary lg:text-sm">{detail}</p>
        </div>
      </li>
    ))}
  </ol>
);
