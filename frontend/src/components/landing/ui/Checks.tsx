import { LuCheck } from 'react-icons/lu';

export function Checks({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-col gap-14 text-[calc(1.7*var(--landing-rem))]/[1.35] font-medium md:text-[calc(1.9*var(--landing-rem))]/[1.35]">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-12"><span aria-hidden="true" className={`mt-1 flex size-24 shrink-0 items-center justify-center rounded-full ${light ? 'bg-white text-landing-brand' : 'bg-landing-badge text-landing-brand'}`}><LuCheck aria-hidden="true" className="size-14" strokeWidth={3} /></span>{t}</li>
      ))}
    </ul>
  );
}
