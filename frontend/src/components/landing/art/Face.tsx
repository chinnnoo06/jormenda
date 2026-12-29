import { Photo } from '@/components/landing/ui/Photo';
import type { TPerson } from '@/types/landing/art';
import { cn } from '@/utils/cn';
import { FACES } from '@/utils/data/landing/art';

export function Face({ who, className }: { who: TPerson; className?: string }) {
  return <span aria-hidden="true" className={cn('relative block size-[2.6em] shrink-0 overflow-hidden rounded-full bg-landing-icon-bg', className)}><Photo name={FACES[who][1]} sizes="120px" /></span>;
}
