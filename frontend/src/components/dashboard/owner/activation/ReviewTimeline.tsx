import { HiOutlineCheck, HiOutlineClock, HiOutlineCreditCard, HiOutlineDocumentText } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

export type TActivationStep = 'submit' | 'review' | 'pay';

const STEPS = [
  { key: 'submit', icon: HiOutlineDocumentText, title: 'Activa tu cuenta', detail: 'Capturas la razón social, el RFC y el domicilio de tu empresa.' },
  { key: 'review', icon: HiOutlineClock, title: 'Revisión de datos', detail: 'Revisamos tu RFC en el SAT. Suele tardar menos de un día hábil y te avisamos por correo.' },
  { key: 'pay', icon: HiOutlineCreditCard, title: 'Contrata tus lugares', detail: 'Eliges cuántos trabajadores activos necesitas y pagas por WhatsApp o transferencia.' },
] as const;

const DOT = {
  done: 'bg-success text-on-brand',
  current: 'border-2 border-brand bg-card text-brand',
  next: 'border border-line bg-surface text-secondary',
} as const;

// Los pasos para contratar, con el actual marcado.
export const ReviewTimeline = ({ step }: { step: TActivationStep }) => {
  const currentIndex = STEPS.findIndex(({ key }) => key === step);

  return (
    <ol className="flex flex-col">
      {STEPS.map(({ key, icon: StepIcon, title, detail }, index) => {
        const state = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'next';
        const Icon = state === 'done' ? HiOutlineCheck : StepIcon;
        return (
          <li key={key} className="relative flex gap-4 pb-4 last:pb-0">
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
        );
      })}
    </ol>
  );
};
