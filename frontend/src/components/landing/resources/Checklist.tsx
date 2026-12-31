import { useState } from 'react';
import { CHECKLIST } from '@/utils/data/landing/checklist';

export function Checklist() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <div>
      <p aria-live="polite" className="mb-4 text-[17px]/[1.3] font-semibold text-brand md:mb-6 md:text-[20px]/[1.3]">{done.length} de {CHECKLIST.length} listos</p>
      <ul className="border-t border-line">
        {CHECKLIST.map(([title, text], i) => (
          <li key={title} className="border-b border-line">
            <label className="flex cursor-pointer items-start gap-4 py-5 md:gap-6 md:py-7">
              <input type="checkbox" checked={done.includes(i)} onChange={(e) => setDone(e.target.checked ? [...done, i] : done.filter((d) => d !== i))} className="mt-0.5 size-6 shrink-0 accent-brand md:size-7" />
              <span><span className="block text-[20px]/[1.25] font-semibold md:text-[26px]/[1.2]">{title}</span><span className="mt-1 block text-[16px]/[1.4] text-secondary md:mt-2 md:text-[19px]/[1.4]">{text}</span></span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
