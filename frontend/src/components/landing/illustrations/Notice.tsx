import { HiOutlineCheck } from 'react-icons/hi2';
import { Face } from '@/components/landing/illustrations/Face';
import { ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import type { TPerson } from '@/types/landing/art';
import { cn } from '@/utils/cn';

type TNoticeProps = { text: [string, string]; who?: TPerson };

// Aviso breve de algo que se acaba de registrar: con la cara de quien lo hizo o con una palomita.
export const Notice = ({ text: [title, detail], who }: TNoticeProps) => (
  <div className={cn('flex animate-landing-pop items-center gap-[0.75em] border border-line bg-card py-[0.75em] pr-[1.5em] pl-[0.75em] text-left leading-snug whitespace-nowrap text-main shadow-md', ART_RADIUS)}>
    {who ? (
      <span className="relative">
        <Face who={who} className="size-[3em]" />
        <span className="absolute -right-[0.25em] -bottom-[0.25em] flex size-[1.25em] items-center justify-center rounded-full bg-success text-on-brand ring-2 ring-card">
          <HiOutlineCheck aria-hidden="true" className="size-[0.75em] stroke-2" />
        </span>
      </span>
    ) : (
      <span className="flex size-[2.5em] shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
        <HiOutlineCheck aria-hidden="true" className="size-[1.25em] stroke-2" />
      </span>
    )}
    <span className="flex flex-col gap-[0.25em]">
      <b className="leading-none font-medium">{title}</b>
      <span className={cn('text-secondary tabular-nums', ART_SMALL)}>{detail}</span>
    </span>
  </div>
);
