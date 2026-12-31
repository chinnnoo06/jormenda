import { LuCheck } from 'react-icons/lu';

export function Checks({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-col gap-3.5 text-[17px]/[1.35] font-medium md:text-[19px]/[1.35]">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className={`mt-0.25 flex size-6 shrink-0 items-center justify-center rounded-full ${light ? 'bg-card text-brand' : 'bg-brand/15 text-brand'}`}><LuCheck aria-hidden="true" className="size-3.5" strokeWidth={3} /></span>{t}</li>
      ))}
    </ul>
  );
}
