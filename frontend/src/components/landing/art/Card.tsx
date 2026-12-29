import type { ReactNode, Ref } from 'react';
import { FLOAT } from '@/components/landing/art/styles';
import { cn } from '@/utils/cn';

export function Card({ children, className, title, tag, ref }: { children: ReactNode; className?: string; title?: string; tag?: string; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={cn('rounded-[1.4em] bg-white p-[1.4em] text-left leading-[1.35] text-landing-ink outline outline-landing-ink/6', FLOAT, className)}>
      {title && (
        <p className="mb-[1em] flex items-center justify-between gap-[1em] font-semibold">
          {title}
          {tag && <span className="text-[0.8em] font-normal text-landing-mute-strong">{tag}</span>}
        </p>
      )}
      {children}
    </div>
  );
}
