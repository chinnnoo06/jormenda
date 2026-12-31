import type { ReactNode, Ref } from 'react';
import lockup from '@/assets/media/jormenda-lockup-color.svg';

import { cn } from '@/utils/cn';

export function PhoneFrame({ children, className, ref }: { children: ReactNode; className?: string; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={cn('w-[19em] rounded-[3em] bg-main p-[0.6em] text-left leading-[1.35] text-main', 'shadow-md', className)}>
      <div className="rounded-[2.45em] bg-page p-[1.2em] pb-[1.6em]">
        <div className="mx-auto mb-[1.2em] h-[1.3em] w-[5.4em] rounded-full bg-main" />
        <div className="mb-[1.2em] flex items-center justify-between">
          <img src={lockup} alt="" width={127} height={25} className="h-[1.55em] w-auto" />
          <span className="text-[0.8em] text-secondary">Hoy</span>
        </div>
        {children}
      </div>
    </div>
  );
}
