import { LuCheck } from 'react-icons/lu';
import { Face } from '@/components/landing/art/Face';
import { FLOAT } from '@/components/landing/art/styles';
import type { TPerson } from '@/types/landing/art';
import { cn } from '@/utils/cn';

/** Aviso breve de algo que se acaba de registrar. */
export function Notice({ text: [title, detail], who }: { text: [string, string]; who?: TPerson }) {
  return (
    <div className={cn('flex animate-landing-pop items-center gap-[0.8em] rounded-[1.3em] bg-white py-[0.8em] pr-[1.5em] pl-[0.9em] text-left leading-[1.3] whitespace-nowrap text-landing-ink', FLOAT)}>
      {who ? <span className="relative"><Face who={who} className="size-[3em]" /><span className="absolute -right-[0.2em] -bottom-[0.2em] flex size-[1.3em] items-center justify-center rounded-full bg-landing-ok text-white ring-2 ring-white"><LuCheck aria-hidden="true" className="size-[0.8em]" strokeWidth={3.4} /></span></span>
        : <span className="flex size-[2.6em] shrink-0 items-center justify-center rounded-full bg-landing-ok-bg text-landing-ok"><LuCheck aria-hidden="true" className="size-[1.3em]" strokeWidth={2.6} /></span>}
      <span><b className="block font-semibold">{title}</b><span className="text-[0.88em] text-landing-mute-strong">{detail}</span></span>
    </div>
  );
}
