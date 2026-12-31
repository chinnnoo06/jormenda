import { LuCheck, LuX } from 'react-icons/lu';
import { GAP, H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

export function Compare({ title, no, yes }: { title: string; no: [string, string[]]; yes: [string, string[]] }) {
  return (
    <section className={cn(LANDING_SHELL, GAP)}>
      <div className="rounded-landing-card-sm bg-card p-5 pt-10 md:rounded-landing-card md:p-20">
        <h2 className={cn(H2, 'mb-8.5 md:mb-15')}>{title}</h2>
        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          {[no, yes].map(([name, items], k) => (
            <div key={name} className={cn('rounded-landing-card-sm p-6.5 md:rounded-[28px] md:p-12.5', k ? 'bg-brand text-on-brand' : 'bg-page')}>
              <h3 className="mb-6 text-[22px]/[1.2] font-semibold md:text-[28px]/[1.2]">{name}</h3>
              <ul className="flex flex-col gap-4.5 text-[16px]/[1.45] md:text-[19px]/[1.45]">
                {items.map((t) => (
                  <li key={t} className="flex gap-3.5">
                    {k ? <LuCheck aria-hidden="true" className="mt-0.75 size-5 shrink-0" strokeWidth={2.6} /> : <LuX aria-hidden="true" className="mt-0.75 size-5 shrink-0 text-secondary" strokeWidth={2.6} />}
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
