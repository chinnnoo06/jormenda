import { cn } from '@/utils/cn';
import { GRADIENT_LINE, GRADIENT_TEXT } from '@/components/landing/ui/styles';

export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return <p className={cn(GRADIENT_LINE, GRADIENT_TEXT, 'w-fit text-[14px]/[1.3] font-bold uppercase', className)}>{children}</p>;
}
