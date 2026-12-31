import { HiOutlineCheck } from 'react-icons/hi2';
import { Face } from '@/components/landing/illustrations/Face';
import type { TPerson } from '@/types/landing/art';

type TNoticeProps = { text: [string, string]; who?: TPerson };

// Aviso breve de algo que se acaba de registrar: con la cara de quien lo hizo o con una palomita.
export const Notice = ({ text: [title, detail], who }: TNoticeProps) => (
  <div className="flex animate-landing-pop items-center gap-[0.8em] rounded-xl border border-line bg-card py-[0.8em] pr-[1.5em] pl-[0.9em] text-left leading-snug whitespace-nowrap text-main shadow-md">
    {who ? (
      <span className="relative">
        <Face who={who} className="size-[3em]" />
        <span className="absolute -right-[0.2em] -bottom-[0.2em] flex size-[1.3em] items-center justify-center rounded-full bg-success text-on-brand ring-2 ring-card">
          <HiOutlineCheck aria-hidden="true" className="size-[0.8em] stroke-3" />
        </span>
      </span>
    ) : (
      <span className="flex size-[2.6em] shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
        <HiOutlineCheck aria-hidden="true" className="size-[1.3em] stroke-2" />
      </span>
    )}
    <span>
      <b className="block font-semibold">{title}</b>
      <span className="text-[0.88em] text-secondary tabular-nums">{detail}</span>
    </span>
  </div>
);
