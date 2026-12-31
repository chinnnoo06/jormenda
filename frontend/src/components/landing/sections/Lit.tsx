import { WipeText } from '@/components/landing/ui/WipeText';
import { GAP, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

export function Lit({ children }: { children: string }) {
  return <section className={cn(LANDING_SHELL, GAP)}><WipeText parts={[{ text: children }]} className="text-4xl leading-tight font-medium md:text-5xl lg:text-6xl" /></section>;
}
