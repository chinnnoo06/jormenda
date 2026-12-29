import { cn } from '@/utils/cn';

export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return <p className={cn('landing-gradient-line landing-gradient-text w-fit text-[calc(1.4*var(--landing-rem))]/[1.3] font-bold uppercase', className)}>{children}</p>;
}
