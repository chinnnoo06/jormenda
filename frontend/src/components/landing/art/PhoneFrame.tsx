import type { ReactNode, Ref } from 'react';
import lockup from '@/assets/media/jormenda-lockup-color.svg';
import { FLOAT } from '@/components/landing/art/styles';
import { cn } from '@/utils/cn';

export function PhoneFrame({ children, className, ref }: { children: ReactNode; className?: string; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={cn('w-[19em] rounded-[3em] bg-landing-ink p-[0.6em] text-left leading-[1.35] text-landing-ink', FLOAT, className)}>
      <div className="rounded-[2.45em] bg-landing-canvas p-[1.2em] pb-[1.6em]">
        <div className="mx-auto mb-[1.2em] h-[1.3em] w-[5.4em] rounded-full bg-landing-ink" />
        <div className="mb-[1.2em] flex items-center justify-between">
          <img src={lockup} alt="" width={127} height={25} className="h-[1.55em] w-auto" />
          <span className="text-[0.8em] text-landing-mute-strong">Hoy</span>
        </div>
        {children}
      </div>
    </div>
  );
}
