import type { ReactNode, Ref } from 'react';
import lockup from '@/assets/media/jormenda-lockup-color.svg';
import { ART_SMALL } from '@/components/landing/illustrations/styles';
import { cn } from '@/utils/cn';

// El marco del celular: su forma es la del aparato, no la del panel; adentro, la app con sus medidas.
export const PhoneFrame = ({ children, className, ref }: { children: ReactNode; className?: string; ref?: Ref<HTMLDivElement> }) => (
  <div ref={ref} className={cn('w-[19em] rounded-[3em] bg-main p-[0.5em] text-left leading-snug text-main shadow-md', className)}>
    <div className="flex flex-col gap-[1em] rounded-[2.5em] bg-page p-[1.25em] pb-[1.5em]">
      <div className="mx-auto h-[1.25em] w-[5.5em] rounded-full bg-main" />
      <div className="flex items-center justify-between">
        <img src={lockup} alt="" width={127} height={25} className="h-[1.5em] w-auto" />
        <span className={cn('text-secondary', ART_SMALL)}>Hoy</span>
      </div>
      {children}
    </div>
  </div>
);
