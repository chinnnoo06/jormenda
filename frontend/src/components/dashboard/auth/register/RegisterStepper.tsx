import { HiOutlineCheck } from 'react-icons/hi2';

type TRegisterStepperProps = {
  steps: readonly string[];
  current: number;
};

const CIRCLE = {
  done: 'bg-main text-page',
  active: 'bg-brand text-on-brand',
  pending: 'border border-line bg-card text-secondary',
} as const;

export const RegisterStepper = ({ steps, current }: TRegisterStepperProps) => (
  <ol className="flex items-center gap-2" aria-label="Pasos del registro">
    {steps.map((step, index) => {
      const done = index < current;
      const active = index === current;
      const status = done ? 'done' : active ? 'active' : 'pending';
      return (
        <li key={step} className="flex flex-1 items-center gap-2 last:flex-none" aria-current={active ? 'step' : undefined}>
          <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-medium tabular-nums lg:size-10 lg:text-sm ${CIRCLE[status]}`}>
            {done ? <HiOutlineCheck className="size-4 lg:size-4.5" strokeWidth={3} aria-hidden /> : index + 1}
          </span>
          <span className={`sr-only text-xs font-medium sm:not-sr-only lg:text-sm ${active ? 'text-main' : 'text-secondary'}`}>{step}</span>
          {index < steps.length - 1 && <span className={`h-px flex-1 ${done ? 'bg-main' : 'bg-line'}`} />}
        </li>
      );
    })}
  </ol>
);
