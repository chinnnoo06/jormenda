import { useState } from 'react';
import { CHECKLIST } from '@/utils/data/landing/checklist';

export function Checklist() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <div>
      <p aria-live="polite" className="mb-16 text-[calc(1.7*var(--landing-rem))]/[1.3] font-semibold text-landing-brand md:mb-24 md:text-[calc(2*var(--landing-rem))]/[1.3]">{done.length} de {CHECKLIST.length} listos</p>
      <ul className="border-t border-landing-line">
        {CHECKLIST.map(([title, text], i) => (
          <li key={title} className="border-b border-landing-line">
            <label className="flex cursor-pointer items-start gap-16 py-20 md:gap-24 md:py-28">
              <input type="checkbox" checked={done.includes(i)} onChange={(e) => setDone(e.target.checked ? [...done, i] : done.filter((d) => d !== i))} className="mt-2 size-24 shrink-0 accent-landing-brand md:size-28" />
              <span><span className="block text-[calc(2*var(--landing-rem))]/[1.25] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.2]">{title}</span><span className="mt-4 block text-[calc(1.6*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-8 md:text-[calc(1.9*var(--landing-rem))]/[1.4]">{text}</span></span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
