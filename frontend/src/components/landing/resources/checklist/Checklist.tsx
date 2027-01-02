import { useState } from 'react';
import { cn } from '@/utils/cn';
import { CHECKLIST } from '@/utils/data/landing/checklist';

// La lista de pasos para marcar, como pieza de la portada. Lo marcado vive solo en la página: se borra al cerrarla.
export const Checklist = () => {
  const [done, setDone] = useState<number[]>([]);
  const toggle = (index: number, checked: boolean) => setDone((current) => (checked ? [...current, index] : current.filter((i) => i !== index)));

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl bg-card p-6 text-left lg:p-12">
      <div className="flex flex-col gap-2">
        <p aria-live="polite" className="text-base font-semibold text-brand lg:text-lg">
          {done.length} de {CHECKLIST.length} listos
        </p>
        <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-surface">
          <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${(done.length / CHECKLIST.length) * 100}%` }} />
        </div>
      </div>
      <ol className="flex flex-col border-t border-line">
        {CHECKLIST.map(([title, text], index) => {
          const checked = done.includes(index);

          return (
            <li key={title} className="border-b border-line">
              <label className="flex cursor-pointer items-start gap-4 py-6">
                <span className="flex h-[1lh] shrink-0 items-center text-xl lg:text-2xl">
                  <input type="checkbox" checked={checked} onChange={(event) => toggle(index, event.target.checked)} className="size-6 cursor-pointer accent-brand" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className={cn('text-xl font-semibold transition-colors duration-300 lg:text-2xl', checked && 'text-secondary line-through decoration-brand')}>
                    {index + 1}. {title}
                  </span>
                  <span className="text-sm text-secondary lg:text-base">{text}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-secondary lg:text-base">Lo que marques se borra al cerrar la página.</p>
    </div>
  );
};
