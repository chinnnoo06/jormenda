import { LuCheck, LuX } from 'react-icons/lu';
import { GAP, H2 } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

export function Compare({ title, no, yes }: { title: string; no: [string, string[]]; yes: [string, string[]] }) {
  return (
    <section className={cn('landing-shell', GAP)}>
      <div className="rounded-landing-card-sm bg-white p-20 pt-40 md:rounded-landing-card md:p-80">
        <h2 className={cn(H2, 'mb-34 md:mb-60')}>{title}</h2>
        <div className="grid gap-16 md:grid-cols-2 md:gap-40">
          {[no, yes].map(([name, items], k) => (
            <div key={name} className={cn('rounded-landing-card-sm p-26 md:rounded-[calc(2.8*var(--landing-rem))] md:p-50', k ? 'bg-landing-brand text-white' : 'bg-landing-canvas')}>
              <h3 className="mb-24 text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.8*var(--landing-rem))]/[1.2]">{name}</h3>
              <ul className="flex flex-col gap-18 text-[calc(1.6*var(--landing-rem))]/[1.45] md:text-[calc(1.9*var(--landing-rem))]/[1.45]">
                {items.map((t) => (
                  <li key={t} className="flex gap-14">
                    {k ? <LuCheck aria-hidden="true" className="mt-3 size-20 shrink-0" strokeWidth={2.6} /> : <LuX aria-hidden="true" className="mt-3 size-20 shrink-0 text-landing-mute" strokeWidth={2.6} />}
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
